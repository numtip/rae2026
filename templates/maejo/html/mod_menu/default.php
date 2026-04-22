<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Menu Module Override - Header Navigation
 * Position: header-nav
 * 
 * Renders main navigation with responsive behavior:
 * - Mobile: Hamburger menu (toggled by header.php)
 * - Desktop: Horizontal navigation bar
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\HTML\HTMLHelper;
use Joomla\CMS\Router\Route;

$lang = Factory::getLanguage();
$currentLang = $lang->getTag();

// Get menu params
$maxDepth = isset($params) ? $params->get('maxlevel', 0) : 0;

?>
<nav class="header-nav-menu flex flex-col md:flex-row gap-1 md:gap-3 lg:gap-4 items-start md:items-center">
    
    <?php 
    if (!empty($list)):
        foreach ($list as $i => $item):
            // Menu item classes
            $menuItemClass = 'nav-item nav-level-' . $item->level;
            $menuItemClass .= $item->active ? ' active font-semibold text-primary' : ' hover:text-primary transition-colors';
            $menuItemClass .= ' text-sm md:text-base px-3 py-2 rounded-lg hover:bg-primary/5';
            
            // Hide level 2+ on mobile
            if ($item->level > 1):
                $menuItemClass .= ' hidden md:block';
            endif;
    ?>
        
        <a href="<?php echo htmlspecialchars($item->link, ENT_QUOTES, 'UTF-8'); ?>" 
           class="<?php echo htmlspecialchars($menuItemClass, ENT_QUOTES, 'UTF-8'); ?>"
           aria-current="<?php echo $item->active ? 'page' : 'false'; ?>">
            
            <?php echo htmlspecialchars($item->title, ENT_QUOTES, 'UTF-8'); ?>
            
            <?php // Show indicator for menu items with children
            if (!empty($item->deeper)):
            ?>
                <span class="ml-1 inline-block" aria-hidden="true">▼</span>
            <?php endif; ?>
        </a>
        
    <?php 
        endforeach;
    else:
    ?>
        <p class="text-sm text-gray-500"><?php echo JText::_('MOD_MENU_EMPTY'); ?></p>
    <?php 
    endif; 
    ?>
    
</nav>

<?php // Language switcher button (rendered in header.php)
// This override focuses on the menu items only
// Language switcher is handled separately in header.php
?>
