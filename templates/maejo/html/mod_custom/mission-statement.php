<?php
/**
 * Mission Statement Module Override
 * 
 * @package     Joomla.Site
 * @subpackage  mod_custom
 * @version     1.0.0
 * 
 * Template: Mission Statement Section
 * Position: mission-statement
 * 
 * Displays 4 mission/vision items in a grid + quote section
 * Layout: 4-column on desktop (1 col mobile, 2 col tablet)
 *         Quote section below (full width)
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Router\Route;
use Joomla\CMS\Language\Text;

// Get module parameters
$sectionTitle = htmlspecialchars($params->get('section_title', JText::_('TPL_MISSION_STATEMENT')), ENT_QUOTES, 'UTF-8');
$sectionSubtitle = htmlspecialchars($params->get('section_subtitle', ''), ENT_QUOTES, 'UTF-8');
$introText = htmlspecialchars($params->get('intro_text', ''), ENT_QUOTES, 'UTF-8');

// Get mission items from repeatable group (this is placeholder - actual from custom fields)
$missionItems = $params->get('mission_items', []);
if (empty($missionItems)) {
    // Default mission items structure
    $missionItems = [
        [
            'title' => htmlspecialchars($params->get('mission_item_1_title', JText::_('TPL_MISSION_VISION')), ENT_QUOTES, 'UTF-8'),
            'description' => htmlspecialchars($params->get('mission_item_1_description', ''), ENT_QUOTES, 'UTF-8'),
        ],
        [
            'title' => htmlspecialchars($params->get('mission_item_2_title', JText::_('TPL_MISSION_MISSION')), ENT_QUOTES, 'UTF-8'),
            'description' => htmlspecialchars($params->get('mission_item_2_description', ''), ENT_QUOTES, 'UTF-8'),
        ],
        [
            'title' => htmlspecialchars($params->get('mission_item_3_title', JText::_('TPL_MISSION_VALUES')), ENT_QUOTES, 'UTF-8'),
            'description' => htmlspecialchars($params->get('mission_item_3_description', ''), ENT_QUOTES, 'UTF-8'),
        ],
        [
            'title' => htmlspecialchars($params->get('mission_item_4_title', JText::_('TPL_MISSION_GOALS')), ENT_QUOTES, 'UTF-8'),
            'description' => htmlspecialchars($params->get('mission_item_4_description', ''), ENT_QUOTES, 'UTF-8'),
        ],
    ];
}

// Get quote
$quoteText = htmlspecialchars($params->get('quote_text', ''), ENT_QUOTES, 'UTF-8');
$quoteAuthor = htmlspecialchars($params->get('quote_author', ''), ENT_QUOTES, 'UTF-8');

// Mission icons (fixed mapping)
$missionIcons = [
    0 => 'target',      // Vision - Target icon
    1 => 'lightbulb',   // Mission - Lightbulb icon
    2 => 'globe',       // Values - Globe icon
    3 => 'award'        // Goals - Award icon
];

// SVG Icons
$icons = [
    'target' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9"/></svg>',
    'lightbulb' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    'globe' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
    'award' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V11a2 2 0 00-2-2h-2m-4-3V7a2 2 0 00-2-2h-4a2 2 0 00-2 2v1m4-3h4m0 11h-4"/></svg>'
];
?>

<section id="mission-statement" class="mission-statement py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-0 bg-white">
    <div class="container-lg max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12 md:mb-16">
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
                <?php echo $sectionTitle; ?>
            </h2>
            <?php if (!empty($sectionSubtitle)): ?>
                <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-6">
                    <?php echo $sectionSubtitle; ?>
                </p>
            <?php endif; ?>
            <?php if (!empty($introText)): ?>
                <p class="text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                    <?php echo $introText; ?>
                </p>
            <?php endif; ?>
        </div>

        <!-- Mission Items Grid: 1 col → 2 cols (md) → 4 cols (lg) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
            <?php foreach ($missionItems as $index => $item): ?>
                <?php
                    $title = $item['title'] ?? '';
                    $description = $item['description'] ?? '';
                    $iconName = isset($missionIcons[$index]) ? $missionIcons[$index] : 'target';
                ?>
                
                <!-- Mission Card -->
                <div class="mission-card group rounded-2xl p-8 md:p-10 bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 hover:border-primary/30 hover:shadow-lg transition-all duration-300 flex flex-col text-center">
                    
                    <!-- Icon -->
                    <div class="mb-6 inline-flex justify-center">
                        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white group-hover:from-accent group-hover:to-primary transition-all duration-300">
                            <?php echo isset($icons[$iconName]) ? $icons[$iconName] : $icons['target']; ?>
                        </div>
                    </div>
                    
                    <!-- Title -->
                    <h3 class="text-xl md:text-2xl font-black text-gray-900 mb-3">
                        <?php echo $title; ?>
                    </h3>
                    
                    <!-- Description -->
                    <p class="text-sm md:text-base text-gray-700 leading-relaxed">
                        <?php echo nl2br($description); ?>
                    </p>
                </div>
            <?php endforeach; ?>
        </div>

        <!-- Quote Section (conditional) -->
        <?php if (!empty($quoteText)): ?>
            <div class="quote-section mt-16 md:mt-20 rounded-2xl p-8 md:p-12 lg:p-16 bg-gradient-to-br from-primary via-primary/90 to-primary/80 relative overflow-hidden">
                
                <!-- Background decoration -->
                <div class="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <div class="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
                
                <!-- Content -->
                <div class="relative z-10 text-center">
                    <!-- Quote marks icon -->
                    <div class="mb-6 text-accent opacity-70">
                        <svg class="w-12 h-12 mx-auto" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5-1.5 0-3 .75-3 4v4c0 1 0 4.5 7 4.5 0 0 0 .5-1 .5s-4.5-1-4.5-5V5c0-1 .75-3.25 3-3.25S7 3 7 5v7c0 4-2 5-4 5-2.5 0-3-1.5-3-1.5z"/>
                        </svg>
                    </div>
                    
                    <!-- Quote Text -->
                    <blockquote class="text-2xl md:text-3xl lg:text-4xl font-black text-white italic mb-6">
                        "<?php echo $quoteText; ?>"
                    </blockquote>
                    
                    <!-- Author -->
                    <?php if (!empty($quoteAuthor)): ?>
                        <p class="text-lg md:text-xl text-white/90 font-semibold">
                            — <?php echo $quoteAuthor; ?>
                        </p>
                    <?php endif; ?>
                </div>
            </div>
        <?php endif; ?>

        <!-- CTA Button (optional) -->
        <?php if ($params->get('show_mission_cta', false)): ?>
            <div class="text-center mt-12 md:mt-16">
                <a href="<?php echo htmlspecialchars($params->get('mission_cta_link', '#'), ENT_QUOTES, 'UTF-8'); ?>" 
                   class="inline-block px-8 md:px-10 py-3 md:py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300">
                    <?php echo htmlspecialchars($params->get('mission_cta_text', JText::_('TPL_LEARN_MORE')), ENT_QUOTES, 'UTF-8'); ?>
                </a>
            </div>
        <?php endif; ?>
    </div>
</section>
