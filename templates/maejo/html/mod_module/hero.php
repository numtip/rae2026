<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Module Hero Wrapper
 * Specialized wrapper for hero banner sections
 * Used by position: hero-banner
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;

$module = $displayData['module'];

// Hero-specific classes
$class = 'module-hero-banner hero-wrapper min-h-[85vh] bg-gradient-to-br from-primary to-primary/80 py-12 lg:py-20 flex items-center';

?>
<section class="<?php echo htmlspecialchars($class, ENT_QUOTES, 'UTF-8'); ?>" data-position="hero-banner" role="region" aria-label="Hero Banner">
    <div class="container mx-auto px-4 w-full">
        <div class="hero-content">
            <?php echo $displayData['content']; ?>
        </div>
    </div>
</section>
