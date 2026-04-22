<?php
/**
 * Featured Services Module Override
 * 
 * @package     Joomla.Site
 * @subpackage  mod_custom
 * @version     1.0.0
 * 
 * Template: Featured Services Section
 * Position: featured-services
 * 
 * Displays 6 service cards in a responsive grid (1→2→3→6 columns)
 * Each card shows: icon + title + description
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Helper\ContentHelper;
use Joomla\CMS\HTML\HTMLHelper;
use Joomla\CMS\Router\Route;
use Joomla\CMS\Language\Text;

// Get module parameters
$categoryId = $params->get('service_category_id', 0);
$serviceLimit = $params->get('service_limit', 6);
$sectionTitle = htmlspecialchars($params->get('section_title', JText::_('TPL_FEATURED_SERVICES')), ENT_QUOTES, 'UTF-8');
$sectionSubtitle = htmlspecialchars($params->get('section_subtitle', ''), ENT_QUOTES, 'UTF-8');

// Get articles from Services category
$db = Factory::getContainer()->get('DatabaseDriver');
$query = $db->getQuery(true)
    ->select('a.id, a.title, a.introtext, a.images, c.id as cat_id, c.title as cat_title')
    ->from($db->quoteName('#__content', 'a'))
    ->innerJoin($db->quoteName('#__categories', 'c') . ' ON a.catid = c.id')
    ->where('a.state = 1')
    ->where('a.access IN (' . implode(',', Factory::getUser()->getAuthorisedViewLevels()) . ')')
    ->where('c.published = 1')
    ->where('c.title = "Services"');

$query->order('a.ordering ASC, a.created DESC');
$query->setLimit($serviceLimit);

$db->setQuery($query);

try {
    $articles = $db->loadObjectList();
} catch (Exception $e) {
    $articles = [];
}

// Icon mapping for services (maps to custom field values)
$iconMap = [
    'graduation-cap' => 'graduation-cap',
    'file-text' => 'file-text',
    'users' => 'users',
    'flask-conical' => 'flask-conical',
    'building-2' => 'building-2',
    'heart-pulse' => 'heart-pulse'
];

// SVG Icons (Lucide-style)
$icons = [
    'graduation-cap' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6m0 0l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 16m20-6l-8.97-5.7a1.94 1.94 0 00-2.06 0L2 10m0 0v6m0 0l8.97 5.7a1.94 1.94 0 002.06 0l8.97-5.7"/><path d="M12 9v6m0 0l-5.97-3.59m11.94 0L12 15"/></svg>',
    'file-text' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>',
    'users' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
    'flask-conical' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 2v7.527a2 2 0 001.514 1.932l5.5 1.428a2 2 0 011.972 2.31l-.833 6.846A2 2 0 0116.464 22h-8.928a2 2 0 01-1.989-1.957l-.833-6.846a2 2 0 011.972-2.31l5.5-1.428A2 2 0 0013 9.527V2"/><line x1="6" y1="2" x2="18" y2="2"/></svg>',
    'building-2' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/><line x1="9" y1="5" x2="9" y2="9"/><line x1="15" y1="5" x2="15" y2="9"/></svg>',
    'heart-pulse' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
];

// Custom fields will be loaded per article via plugin if enabled
// Fallback: All custom field values come from module params or article custom fields plugin
?>

<section id="featured-services" class="featured-services py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-0 bg-white">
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

        <!-- Services Grid: 1 col → 2 cols (md) → 3 cols (lg) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <?php if (!empty($articles)): ?>
                <?php foreach ($articles as $article): ?>
                    <?php
                    // Get custom field for service icon
                    $serviceIcon = 'graduation-cap'; // default
                    
                    // Try to fetch from custom fields (placeholder - actual implementation depends on field plugin)
                    $customFields = isset($article->fieldvalues) ? (array) $article->fieldvalues : [];
                    if (isset($customFields['service_icon'])) {
                        $icon = htmlspecialchars($customFields['service_icon'], ENT_QUOTES, 'UTF-8');
                        $serviceIcon = isset($iconMap[$icon]) ? $icon : 'graduation-cap';
                    }
                    
                    $title = htmlspecialchars($article->title, ENT_QUOTES, 'UTF-8');
                    $introtext = strip_tags($article->introtext);
                    $introtext = htmlspecialchars(substr($introtext, 0, 150), ENT_QUOTES, 'UTF-8');
                    if (strlen($article->introtext) > 150) {
                        $introtext .= '...';
                    }
                    
                    $link = Route::_('index.php?view=article&id=' . $article->id . '&catid=' . $article->cat_id);
                    ?>
                    
                    <!-- Service Card -->
                    <div class="service-card group bg-white rounded-2xl p-8 md:p-10 border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 flex flex-col">
                        
                        <!-- Icon -->
                        <div class="mb-6 inline-flex">
                            <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center text-primary group-hover:text-accent transition-colors duration-300">
                                <?php echo isset($icons[$serviceIcon]) ? $icons[$serviceIcon] : $icons['graduation-cap']; ?>
                            </div>
                        </div>
                        
                        <!-- Title -->
                        <h3 class="text-xl md:text-2xl font-black text-gray-900 mb-3 group-hover:text-primary transition-colors">
                            <?php echo $title; ?>
                        </h3>
                        
                        <!-- Description -->
                        <p class="text-sm md:text-base text-gray-600 leading-relaxed mb-6 flex-grow">
                            <?php echo $introtext; ?>
                        </p>
                        
                        <!-- Link -->
                        <a href="<?php echo $link; ?>" class="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                            <?php echo JText::_('TPL_READ_MORE'); ?>
                            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </a>
                    </div>
                <?php endforeach; ?>
            <?php else: ?>
                <div class="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12">
                    <p class="text-gray-600">
                        <?php echo JText::_('TPL_NO_ARTICLES_FOUND'); ?>
                    </p>
                </div>
            <?php endif; ?>
        </div>

        <!-- CTA Button (optional) -->
        <?php if ($params->get('show_services_cta', true)): ?>
            <div class="text-center mt-12 md:mt-16">
                <a href="<?php echo htmlspecialchars($params->get('services_cta_link', '#'), ENT_QUOTES, 'UTF-8'); ?>" 
                   class="inline-block px-8 md:px-10 py-3 md:py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300">
                    <?php echo htmlspecialchars($params->get('services_cta_text', JText::_('TPL_EXPLORE_ALL_SERVICES')), ENT_QUOTES, 'UTF-8'); ?>
                </a>
            </div>
        <?php endif; ?>
    </div>
</section>
