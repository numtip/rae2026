<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Module Default Wrapper
 * Standard wrapper for all modules not using specialized layouts
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\HTML\HTMLHelper;

$module = $displayData['module'];
$attribs = $displayData['attribs'];

// Extract position name for CSS classes
$position = $module->position;
$class = 'module-' . $position . ' module-wrapper';

// Add module-specific classes
if (!empty($module->showtitle)) {
    $class .= ' has-title';
}

?>
<div class="<?php echo htmlspecialchars($class, ENT_QUOTES, 'UTF-8'); ?>" data-position="<?php echo htmlspecialchars($position, ENT_QUOTES, 'UTF-8'); ?>">
    
    <?php if ((bool) $module->showtitle): ?>
        <h3 class="module-title text-lg md:text-xl font-bold text-primary mb-4">
            <?php echo htmlspecialchars($module->title, ENT_QUOTES, 'UTF-8'); ?>
        </h3>
    <?php endif; ?>
    
    <div class="module-content">
        <?php echo $displayData['content']; ?>
    </div>
    
</div>
