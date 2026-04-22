<?php
/**
 * Featured Events Module Override
 * 
 * @package     Joomla.Site
 * @subpackage  mod_custom
 * @version     1.0.0
 * 
 * Template: Featured Events Section
 * Position: featured-events
 * 
 * Displays upcoming events in a calendar-inspired card grid
 * Layout: Event cards with date (day/month), time, location, category
 *         Supports month/year filtering (if needed)
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Router\Route;
use Joomla\CMS\Language\Text;

// Get module parameters
$eventLimit = $params->get('event_limit', 6);
$sectionTitle = htmlspecialchars($params->get('section_title', JText::_('TPL_FEATURED_EVENTS')), ENT_QUOTES, 'UTF-8');
$sectionSubtitle = htmlspecialchars($params->get('section_subtitle', ''), ENT_QUOTES, 'UTF-8');

// Get articles from Events category
$db = Factory::getContainer()->get('DatabaseDriver');

$query = $db->getQuery(true)
    ->select('a.id, a.title, a.introtext, a.images, a.created, a.publish_up, c.id as cat_id, c.title as cat_title')
    ->from($db->quoteName('#__content', 'a'))
    ->innerJoin($db->quoteName('#__categories', 'c') . ' ON a.catid = c.id')
    ->where('a.state = 1')
    ->where('a.access IN (' . implode(',', Factory::getUser()->getAuthorisedViewLevels()) . ')')
    ->where('c.published = 1')
    ->where('c.title LIKE "%Events%"')
    ->where('a.publish_up > NOW()')  // Only future events
    ->order('a.publish_up ASC')
    ->setLimit($eventLimit);

$db->setQuery($query);

try {
    $events = $db->loadObjectList();
} catch (Exception $e) {
    $events = [];
}

// Event type color mapping (by subcategory)
$eventColors = [
    'Academic' => ['bg' => 'from-blue-500/10 to-blue-400/5', 'border' => 'border-blue-200', 'badge' => 'bg-blue-100 text-blue-700'],
    'Conference' => ['bg' => 'from-purple-500/10 to-purple-400/5', 'border' => 'border-purple-200', 'badge' => 'bg-purple-100 text-purple-700'],
    'Career' => ['bg' => 'from-green-500/10 to-green-400/5', 'border' => 'border-green-200', 'badge' => 'bg-green-100 text-green-700'],
    'General' => ['bg' => 'from-amber-500/10 to-amber-400/5', 'border' => 'border-amber-200', 'badge' => 'bg-amber-100 text-amber-700']
];

// Helper function to extract image
function getEventImage($imagesJson) {
    if (empty($imagesJson)) return null;
    
    $images = json_decode($imagesJson);
    if (isset($images->image_intro) && !empty($images->image_intro)) {
        return htmlspecialchars($images->image_intro, ENT_QUOTES, 'UTF-8');
    }
    return null;
}

// Helper function to format date (day + month)
function formatEventDate($dateString, $lang = 'en-GB') {
    $dateTime = new DateTime($dateString);
    
    if ($lang === 'th-TH') {
        $day = (int)$dateTime->format('d');
        $monthNames = [
            1 => 'ม.ค.', 2 => 'ก.พ.', 3 => 'มี.ค.', 4 => 'เม.ย.',
            5 => 'พ.ค.', 6 => 'มิ.ย.', 7 => 'ก.ค.', 8 => 'ส.ค.',
            9 => 'ก.ย.', 10 => 'ต.ค.', 11 => 'พ.ย.', 12 => 'ธ.ค.'
        ];
        $month = $monthNames[(int)$dateTime->format('m')];
        return ['day' => $day, 'month' => $month];
    } else {
        $day = (int)$dateTime->format('d');
        $month = $dateTime->format('M');
        return ['day' => $day, 'month' => $month];
    }
}

// Helper function to get event type color
function getEventTypeColor($categoryTitle) {
    global $eventColors;
    
    foreach ($eventColors as $key => $colors) {
        if (stripos($categoryTitle, $key) !== false) {
            return $colors;
        }
    }
    
    return $eventColors['General'];
}

// Get current language
$lang = Factory::getLanguage();
$currentLang = $lang->getTag();
?>

<section id="featured-events" class="featured-events py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-0 bg-white">
    <div class="container-lg max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12 md:mb-16">
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
                <?php echo $sectionTitle; ?>
            </h2>
            <?php if (!empty($sectionSubtitle)): ?>
                <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                    <?php echo $sectionSubtitle; ?>
                </p>
            <?php endif; ?>
        </div>

        <!-- Events Grid: 1 col (mobile) → 2 cols (tablet) → 3 cols (desktop) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <?php if (!empty($events)): ?>
                <?php foreach ($events as $event): ?>
                    <?php
                        $title = htmlspecialchars($event->title, ENT_QUOTES, 'UTF-8');
                        $intro = strip_tags($event->introtext);
                        $intro = htmlspecialchars(substr($intro, 0, 100), ENT_QUOTES, 'UTF-8');
                        if (strlen($event->introtext) > 100) {
                            $intro .= '...';
                        }
                        
                        $image = getEventImage($event->images);
                        $link = Route::_('index.php?view=article&id=' . $event->id . '&catid=' . $event->cat_id);
                        $categoryTitle = htmlspecialchars($event->cat_title, ENT_QUOTES, 'UTF-8');
                        
                        // Format date
                        $dateObj = formatEventDate($event->publish_up, $currentLang);
                        
                        // Get event type colors
                        $colors = getEventTypeColor($event->cat_title);
                        
                        // Get custom field values if available (from com_fields plugin)
                        // Fallback: Use default values if custom fields not loaded
                        $eventTime = isset($event->event_time) && !empty($event->event_time) 
                            ? htmlspecialchars($event->event_time, ENT_QUOTES, 'UTF-8')
                            : '09:00';
                        
                        $eventLocationField = $currentLang === 'th-TH' ? 'event_location_th' : 'event_location_en';
                        $eventLocation = isset($event->{$eventLocationField}) && !empty($event->{$eventLocationField})
                            ? htmlspecialchars($event->{$eventLocationField}, ENT_QUOTES, 'UTF-8')
                            : '';
                    ?>
                    
                    <!-- Event Card -->
                    <a href="<?php echo $link; ?>" 
                       class="event-card group flex flex-col rounded-2xl overflow-hidden border <?php echo $colors['border']; ?> hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full bg-white">
                        
                        <!-- Image Container -->
                        <div class="relative w-full h-48 overflow-hidden bg-gradient-to-br <?php echo $colors['bg']; ?>">
                            <?php if ($image): ?>
                                <img src="<?php echo $image; ?>" 
                                     alt="<?php echo $title; ?>" 
                                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <?php else: ?>
                                <div class="w-full h-full bg-gradient-to-br <?php echo $colors['bg']; ?>"></div>
                            <?php endif; ?>
                            
                            <!-- Date Badge (overlay) -->
                            <div class="absolute top-4 left-4 bg-white rounded-lg p-3 text-center shadow-md">
                                <p class="text-2xl font-black text-gray-900">
                                    <?php echo $dateObj['day']; ?>
                                </p>
                                <p class="text-xs font-bold text-primary uppercase">
                                    <?php echo $dateObj['month']; ?>
                                </p>
                            </div>
                            
                            <!-- Category Badge -->
                            <div class="absolute top-4 right-4">
                                <span class="inline-block px-3 py-1 text-xs font-bold rounded-full <?php echo $colors['badge']; ?>">
                                    <?php echo $categoryTitle; ?>
                                </span>
                            </div>
                        </div>
                        
                        <!-- Content -->
                        <div class="flex flex-col flex-grow p-6 md:p-8">
                            <!-- Title -->
                            <h3 class="text-lg md:text-xl font-black text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                <?php echo $title; ?>
                            </h3>
                            
                            <!-- Description -->
                            <p class="text-sm text-gray-700 mb-4 flex-grow">
                                <?php echo $intro; ?>
                            </p>
                            
                            <!-- Event Details -->
                            <div class="space-y-2 text-sm text-gray-600 border-t border-gray-100 pt-4">
                                <!-- Time -->
                                <div class="flex items-center gap-2">
                                    <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                    <span><?php echo $eventTime; ?></span>
                                </div>
                                
                                <!-- Location -->
                                <?php if (!empty($eventLocation)): ?>
                                    <div class="flex items-start gap-2">
                                        <svg class="w-4 h-4 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                                        </svg>
                                        <span class="leading-tight"><?php echo $eventLocation; ?></span>
                                    </div>
                                <?php endif; ?>
                            </div>
                            
                            <!-- CTA -->
                            <div class="mt-4 pt-4 border-t border-gray-100">
                                <span class="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                                    <?php echo JText::_('TPL_VIEW_EVENT'); ?>
                                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </a>
                <?php endforeach; ?>
            <?php else: ?>
                <div class="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12">
                    <p class="text-gray-600">
                        <?php echo JText::_('TPL_NO_UPCOMING_EVENTS'); ?>
                    </p>
                </div>
            <?php endif; ?>
        </div>

        <!-- View Calendar Button -->
        <?php if ($params->get('show_events_cta', true)): ?>
            <div class="text-center mt-12 md:mt-16">
                <a href="<?php echo htmlspecialchars($params->get('events_cta_link', '#'), ENT_QUOTES, 'UTF-8'); ?>" 
                   class="inline-block px-8 md:px-10 py-3 md:py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300">
                    <?php echo htmlspecialchars($params->get('events_cta_text', JText::_('TPL_VIEW_ALL_EVENTS')), ENT_QUOTES, 'UTF-8'); ?>
                </a>
            </div>
        <?php endif; ?>
    </div>
</section>
