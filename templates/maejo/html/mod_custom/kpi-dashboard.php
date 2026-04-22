<?php
/**
 * KPI Dashboard Module Override
 * 
 * @package     Joomla.Site
 * @subpackage  mod_custom
 * @version     1.0.0
 * 
 * Template: KPI Dashboard Section
 * Position: kpi-dashboard
 * 
 * Displays 4 KPI cards (title, value, change) + simple bar chart
 * Layout: 4-column grid (2 col mobile, 4 col desktop) + full-width chart
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Language\Text;

// Get module parameters
$sectionTitle = htmlspecialchars($params->get('section_title', JText::_('TPL_KPI_DASHBOARD')), ENT_QUOTES, 'UTF-8');
$sectionSubtitle = htmlspecialchars($params->get('section_subtitle', ''), ENT_QUOTES, 'UTF-8');
$chartTitle = htmlspecialchars($params->get('chart_title', JText::_('TPL_KPI_GROWTH_TREND')), ENT_QUOTES, 'UTF-8');

// Get KPI items from repeatable group
$kpiItems = $params->get('kpi_items', []);
if (empty($kpiItems)) {
    // Default KPI items
    $kpiItems = [
        ['title' => 'Students', 'value' => '18,500+', 'change' => '+5%'],
        ['title' => 'Programs', 'value' => '96', 'change' => '+8'],
        ['title' => 'Research Centers', 'value' => '12', 'change' => '+1'],
        ['title' => 'International Partners', 'value' => '45+', 'change' => '+3'],
    ];
}

// Get chart data from repeatable group
$chartData = $params->get('kpi_chart_data', []);
if (empty($chartData)) {
    // Default chart data (7 points)
    $chartData = [
        ['year' => '2556', 'value' => 80],
        ['year' => '2557', 'value' => 95],
        ['year' => '2558', 'value' => 110],
        ['year' => '2559', 'value' => 130],
        ['year' => '2560', 'value' => 150],
        ['year' => '2561', 'value' => 175],
        ['year' => '2562', 'value' => 200],
    ];
}

// KPI icons (fixed mapping)
$kpiIcons = [
    0 => 'users',           // Students - Users icon
    1 => 'book-open',       // Programs - BookOpen icon
    2 => 'award',           // Research - Award icon
    3 => 'flask-conical'    // Partners - Flask icon
];

// SVG Icons
$icons = [
    'users' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
    'book-open' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    'award' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V11a2 2 0 00-2-2h-2m-4-3V7a2 2 0 00-2-2h-4a2 2 0 00-2 2v1m4-3h4m0 11h-4"/></svg>',
    'flask-conical' => '<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 2v7.527a2 2 0 001.514 1.932l5.5 1.428a2 2 0 011.972 2.31l-.833 6.846A2 2 0 0116.464 22h-8.928a2 2 0 01-1.989-1.957l-.833-6.846a2 2 0 011.972-2.31l5.5-1.428A2 2 0 0013 9.527V2"/><line x1="6" y1="2" x2="18" y2="2"/></svg>'
];

// Calculate max value for chart scaling
$maxValue = max(array_column($chartData, 'value')) ?? 200;
?>

<section id="kpi-dashboard" class="kpi-dashboard py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-0 bg-gray-50">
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

        <!-- KPI Cards Grid: 2 cols (mobile/tablet) → 4 cols (desktop) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
            <?php foreach ($kpiItems as $index => $item): ?>
                <?php
                    $title = htmlspecialchars($item['title'] ?? '', ENT_QUOTES, 'UTF-8');
                    $value = htmlspecialchars($item['value'] ?? '', ENT_QUOTES, 'UTF-8');
                    $change = htmlspecialchars($item['change'] ?? '', ENT_QUOTES, 'UTF-8');
                    $iconName = isset($kpiIcons[$index]) ? $kpiIcons[$index] : 'users';
                    $isNegative = strpos($change, '-') === 0;
                ?>
                
                <!-- KPI Card -->
                <div class="kpi-card rounded-2xl p-6 md:p-8 bg-white border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                    
                    <!-- Icon -->
                    <div class="mb-4 inline-flex">
                        <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center text-primary">
                            <?php echo isset($icons[$iconName]) ? $icons[$iconName] : $icons['users']; ?>
                        </div>
                    </div>
                    
                    <!-- Title -->
                    <h3 class="text-sm text-gray-600 font-semibold uppercase tracking-wide mb-2">
                        <?php echo $title; ?>
                    </h3>
                    
                    <!-- Value -->
                    <div class="flex items-baseline gap-2 mb-3">
                        <p class="text-3xl md:text-4xl font-black text-gray-900">
                            <?php echo $value; ?>
                        </p>
                    </div>
                    
                    <!-- Change Indicator -->
                    <p class="text-sm font-semibold <?php echo $isNegative ? 'text-red-600' : 'text-green-600'; ?>">
                        <span class="mr-1"><?php echo $isNegative ? '↓' : '↑'; ?></span>
                        <?php echo $change; ?>
                    </p>
                </div>
            <?php endforeach; ?>
        </div>

        <!-- Bar Chart Section -->
        <div class="rounded-2xl p-8 md:p-12 bg-white border border-gray-100">
            <!-- Chart Title -->
            <h3 class="text-2xl md:text-3xl font-black text-gray-900 mb-8">
                <?php echo $chartTitle; ?>
            </h3>

            <!-- Chart Container -->
            <div class="overflow-x-auto">
                <div class="flex items-end justify-center gap-3 md:gap-4 min-w-min md:min-w-0 h-80 pb-4">
                    <?php foreach ($chartData as $data): ?>
                        <?php
                            $year = htmlspecialchars($data['year'] ?? '', ENT_QUOTES, 'UTF-8');
                            $value = $data['value'] ?? 0;
                            $percentage = ($value / $maxValue) * 100;
                        ?>
                        
                        <!-- Chart Bar -->
                        <div class="flex flex-col items-center gap-3 flex-1">
                            <!-- Bar -->
                            <div class="w-full bg-gradient-to-t from-primary to-primary/70 rounded-t-lg hover:from-accent hover:to-primary transition-all duration-300 cursor-pointer group"
                                 style="height: <?php echo max(10, $percentage); ?>%;"
                                 title="<?php echo "$year: $value"; ?>">
                                <!-- Hover tooltip -->
                                <div class="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap pointer-events-none">
                                    <?php echo $value; ?>
                                </div>
                            </div>
                            
                            <!-- Label -->
                            <p class="text-sm font-semibold text-gray-700 text-center">
                                <?php echo $year; ?>
                            </p>
                        </div>
                    <?php endforeach; ?>
                </div>

                <!-- X-Axis Labels -->
                <div class="mt-6 pt-4 border-t border-gray-200">
                    <p class="text-xs text-gray-600 text-center">
                        <?php echo JText::_('TPL_KPI_TIME_PERIOD'); ?>
                    </p>
                </div>
            </div>

            <!-- Chart Legend (optional) -->
            <div class="mt-8 pt-8 border-t border-gray-200 flex flex-wrap gap-6 justify-center">
                <div class="flex items-center gap-3">
                    <div class="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-primary/70"></div>
                    <span class="text-sm text-gray-700"><?php echo JText::_('TPL_KPI_GROWTH'); ?></span>
                </div>
            </div>
        </div>

        <!-- CTA Button (optional) -->
        <?php if ($params->get('show_kpi_cta', false)): ?>
            <div class="text-center mt-12 md:mt-16">
                <a href="<?php echo htmlspecialchars($params->get('kpi_cta_link', '#'), ENT_QUOTES, 'UTF-8'); ?>" 
                   class="inline-block px-8 md:px-10 py-3 md:py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300">
                    <?php echo htmlspecialchars($params->get('kpi_cta_text', JText::_('TPL_LEARN_MORE')), ENT_QUOTES, 'UTF-8'); ?>
                </a>
            </div>
        <?php endif; ?>
    </div>
</section>
