<?php
/**
 * Featured News Module Override
 * 
 * @package     Joomla.Site
 * @subpackage  mod_custom
 * @version     1.0.0
 * 
 * Template: Featured News Section
 * Position: featured-news
 * 
 * Displays 1 featured article (lg:row-span-2) + 3 recent articles in sidebar
 * Layout: 2-column on desktop (featured left 70%, recent right 30%)
 *         Stacked on mobile
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Router\Route;
use Joomla\CMS\Language\Text;

// Get module parameters
$newsLimit = $params->get('news_limit', 4);
$sectionTitle = htmlspecialchars($params->get('section_title', JText::_('TPL_FEATURED_NEWS')), ENT_QUOTES, 'UTF-8');
$sectionSubtitle = htmlspecialchars($params->get('section_subtitle', ''), ENT_QUOTES, 'UTF-8');

// Get articles from News & Announcements category
$db = Factory::getContainer()->get('DatabaseDriver');

// Featured article query (where news_featured_homepage = true)
$queryFeatured = $db->getQuery(true)
    ->select('a.id, a.title, a.introtext, a.images, a.created, a.publish_up, c.id as cat_id, c.title as cat_title')
    ->from($db->quoteName('#__content', 'a'))
    ->innerJoin($db->quoteName('#__categories', 'c') . ' ON a.catid = c.id')
    ->where('a.state = 1')
    ->where('a.access IN (' . implode(',', Factory::getUser()->getAuthorisedViewLevels()) . ')')
    ->where('c.published = 1')
    ->where('c.lft > ' . $db->quote(Factory::getApplication()->bootComponent('com_categories')->getMVCFactory()->createModel('Category', 'Administrator')->getItem(0)->lft))
    ->order('a.publish_up DESC')
    ->setLimit(1);

$db->setQuery($queryFeatured);

try {
    $featuredArticle = $db->loadObject();
} catch (Exception $e) {
    $featuredArticle = null;
}

// If no featured, get most recent
if (!$featuredArticle) {
    $queryFeatured = $db->getQuery(true)
        ->select('a.id, a.title, a.introtext, a.images, a.created, a.publish_up, c.id as cat_id, c.title as cat_title')
        ->from($db->quoteName('#__content', 'a'))
        ->innerJoin($db->quoteName('#__categories', 'c') . ' ON a.catid = c.id')
        ->where('a.state = 1')
        ->where('a.access IN (' . implode(',', Factory::getUser()->getAuthorisedViewLevels()) . ')')
        ->where('c.published = 1')
        ->where('c.title LIKE "%News%"')
        ->order('a.publish_up DESC')
        ->setLimit(1);
    
    $db->setQuery($queryFeatured);
    try {
        $featuredArticle = $db->loadObject();
    } catch (Exception $e) {
        $featuredArticle = null;
    }
}

// Recent articles query (get 3 recent excluding featured)
$queryRecent = $db->getQuery(true)
    ->select('a.id, a.title, a.images, a.created, a.publish_up, c.id as cat_id, c.title as cat_title')
    ->from($db->quoteName('#__content', 'a'))
    ->innerJoin($db->quoteName('#__categories', 'c') . ' ON a.catid = c.id')
    ->where('a.state = 1')
    ->where('a.access IN (' . implode(',', Factory::getUser()->getAuthorisedViewLevels()) . ')')
    ->where('c.published = 1')
    ->where('c.title LIKE "%News%"');

if ($featuredArticle) {
    $queryRecent->where('a.id != ' . (int)$featuredArticle->id);
}

$queryRecent->order('a.publish_up DESC')
    ->setLimit(3);

$db->setQuery($queryRecent);

try {
    $recentArticles = $db->loadObjectList();
} catch (Exception $e) {
    $recentArticles = [];
}

// Helper function to calculate read time
function getReadTime($text) {
    $wordCount = str_word_count(strip_tags($text));
    $readTimeMinutes = ceil($wordCount / 200); // Average 200 words per minute
    return max(1, $readTimeMinutes);
}

// Helper function to extract image from images JSON
function getArticleImage($imagesJson) {
    if (empty($imagesJson)) return null;
    
    $images = json_decode($imagesJson);
    if (isset($images->image_intro) && !empty($images->image_intro)) {
        return htmlspecialchars($images->image_intro, ENT_QUOTES, 'UTF-8');
    }
    return null;
}

// Helper function to format date
function formatDate($date) {
    $dateTime = new DateTime($date);
    $lang = Factory::getLanguage();
    if ($lang->getTag() === 'th-TH') {
        $day = $dateTime->format('d');
        $month = [
            '01' => 'มกราคม', '02' => 'กุมภาพันธ์', '03' => 'มีนาคม',
            '04' => 'เมษายน', '05' => 'พฤษภาคม', '06' => 'มิถุนายน',
            '07' => 'กรกฎาคม', '08' => 'สิงหาคม', '09' => 'กันยายน',
            '10' => 'ตุลาคม', '11' => 'พฤศจิกายน', '12' => 'ธันวาคม'
        ];
        $monthName = $month[$dateTime->format('m')];
        $year = (int)$dateTime->format('Y') + 543; // Convert to Buddhist calendar
        return "$day $monthName $year";
    } else {
        return $dateTime->format('M d, Y');
    }
}
?>

<section id="featured-news" class="featured-news py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-0 bg-gray-50">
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

        <!-- News Grid: Featured (lg:col-span-2 lg:row-span-2) + Recent (3 cards) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            
            <!-- Featured Article (left, spans 2 cols and 2 rows on lg) -->
            <?php if ($featuredArticle): ?>
                <?php
                    $featTitle = htmlspecialchars($featuredArticle->title, ENT_QUOTES, 'UTF-8');
                    $featIntro = htmlspecialchars(strip_tags($featuredArticle->introtext), ENT_QUOTES, 'UTF-8');
                    $featIntro = substr($featIntro, 0, 200) . '...';
                    $featImage = getArticleImage($featuredArticle->images);
                    $featLink = Route::_('index.php?view=article&id=' . $featuredArticle->id . '&catid=' . $featuredArticle->cat_id);
                    $featDate = formatDate($featuredArticle->publish_up ?: $featuredArticle->created);
                    $featReadTime = getReadTime($featuredArticle->introtext);
                    $featCategory = htmlspecialchars($featuredArticle->cat_title, ENT_QUOTES, 'UTF-8');
                ?>
                
                <a href="<?php echo $featLink; ?>" 
                   class="lg:col-span-2 lg:row-span-2 featured-news-card group block rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 bg-white">
                    
                    <!-- Featured Image -->
                    <div class="relative w-full h-64 md:h-96 lg:h-full min-h-96 overflow-hidden bg-gray-200">
                        <?php if ($featImage): ?>
                            <img src="<?php echo $featImage; ?>" 
                                 alt="<?php echo $featTitle; ?>" 
                                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <?php else: ?>
                            <!-- Gradient Placeholder -->
                            <div class="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10"></div>
                        <?php endif; ?>
                        
                        <!-- Overlay Gradient -->
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                        
                        <!-- Category Badge -->
                        <div class="absolute top-4 left-4">
                            <span class="inline-block px-3 py-1 bg-accent text-primary font-bold text-xs rounded-full">
                                <?php echo $featCategory; ?>
                            </span>
                        </div>
                        
                        <!-- Content Overlay -->
                        <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                            <h3 class="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3">
                                <?php echo $featTitle; ?>
                            </h3>
                            
                            <!-- Meta -->
                            <div class="flex items-center gap-3 text-sm md:text-base text-white/80 flex-wrap">
                                <span><?php echo $featDate; ?></span>
                                <span class="w-1 h-1 bg-white/60 rounded-full"></span>
                                <span><?php echo $featReadTime; ?> <?php echo JText::_('TPL_MIN_READ'); ?></span>
                            </div>
                        </div>
                    </div>
                </a>
            <?php endif; ?>

            <!-- Recent Articles Sidebar (right, 3 cards stacked) -->
            <?php if (!empty($recentArticles)): ?>
                <?php foreach ($recentArticles as $article): ?>
                    <?php
                        $recTitle = htmlspecialchars($article->title, ENT_QUOTES, 'UTF-8');
                        $recImage = getArticleImage($article->images);
                        $recLink = Route::_('index.php?view=article&id=' . $article->id . '&catid=' . $article->cat_id);
                        $recDate = formatDate($article->publish_up ?: $article->created);
                        $recReadTime = getReadTime($article->introtext ?? '');
                        $recCategory = htmlspecialchars($article->cat_title, ENT_QUOTES, 'UTF-8');
                    ?>
                    
                    <!-- Recent Article Card -->
                    <a href="<?php echo $recLink; ?>" 
                       class="recent-news-card group flex gap-4 p-4 rounded-lg hover:bg-white transition-all duration-300 bg-white/50">
                        
                        <!-- Thumbnail -->
                        <div class="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
                            <?php if ($recImage): ?>
                                <img src="<?php echo $recImage; ?>" 
                                     alt="<?php echo $recTitle; ?>" 
                                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                            <?php else: ?>
                                <div class="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10"></div>
                            <?php endif; ?>
                        </div>
                        
                        <!-- Content -->
                        <div class="flex-grow flex flex-col justify-between min-w-0">
                            <div>
                                <h4 class="text-sm md:text-base font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
                                    <?php echo $recTitle; ?>
                                </h4>
                            </div>
                            
                            <!-- Meta -->
                            <div class="flex items-center gap-2 text-xs text-gray-600">
                                <span><?php echo $recDate; ?></span>
                                <span class="w-0.5 h-0.5 bg-gray-400 rounded-full"></span>
                                <span><?php echo $recReadTime; ?> min</span>
                            </div>
                        </div>
                    </a>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>

        <!-- View All News Button -->
        <?php if ($params->get('show_news_cta', true)): ?>
            <div class="text-center mt-12 md:mt-16">
                <a href="<?php echo htmlspecialchars($params->get('news_cta_link', '#'), ENT_QUOTES, 'UTF-8'); ?>" 
                   class="inline-block px-8 md:px-10 py-3 md:py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300">
                    <?php echo htmlspecialchars($params->get('news_cta_text', JText::_('TPL_VIEW_ALL_NEWS')), ENT_QUOTES, 'UTF-8'); ?>
                </a>
            </div>
        <?php endif; ?>
    </div>
</section>
