<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Module Card Wrapper
 * Specialized wrapper for card-based layouts
 * Used by positions: featured-services, featured-news, mission-statement, etc.
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;

$module = $displayData['module'];
$position = $module->position;

// Card-specific classes based on position
$positionClasses = [
    'featured-services' => 'module-card-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5',
    'featured-news' => 'module-card-news grid lg:grid-cols-2 gap-5 lg:gap-6',
    'mission-statement' => 'module-card-mission space-y-8',
    'featured-research' => 'module-card-research grid lg:grid-cols-3 gap-6 lg:gap-8',
    'kpi-dashboard' => 'module-card-kpi space-y-0',
    'featured-events' => 'module-card-events grid lg:grid-cols-3 gap-6 lg:gap-8',
];

$class = isset($positionClasses[$position]) ? $positionClasses[$position] : 'module-card-default';

// Add module title if shown
$hasTitleClass = !empty($module->showtitle) ? ' has-title' : '';
$class .= $hasTitleClass;

?>
<div class="module-card-wrapper module-<?php echo htmlspecialchars($position, ENT_QUOTES, 'UTF-8'); ?>" data-position="<?php echo htmlspecialchars($position, ENT_QUOTES, 'UTF-8'); ?>">
    
    <?php if ((bool) $module->showtitle): ?>
        <h2 class="module-title text-2xl md:text-3xl font-black text-primary mb-8 text-center sm:text-left">
            <?php echo htmlspecialchars($module->title, ENT_QUOTES, 'UTF-8'); ?>
        </h2>
    <?php endif; ?>
    
    <div class="<?php echo htmlspecialchars($class, ENT_QUOTES, 'UTF-8'); ?>">
        <?php echo $displayData['content']; ?>
    </div>
    
</div>
