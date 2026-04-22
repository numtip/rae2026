<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Header Layout Component
 * Renders the main header with navigation, search, and login positions
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Html\HTMLHelper;
use Joomla\CMS\Uri\Uri;

$user = Factory::getUser();
$lang = Factory::getLanguage();
$app = Factory::getApplication();

?>
<header class="bg-white shadow-sm sticky top-0 z-40">
    <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
            
            <!-- Logo Section -->
            <div class="flex-shrink-0 flex items-center">
                <a href="<?php echo Uri::base(); ?>" class="text-2xl font-black text-primary hover:text-primary/80 transition" title="Maejo University">
                    <span class="sr-only">Maejo University - Home</span>
                    <span aria-hidden="true">M</span>
                </a>
            </div>
            
            <!-- Mobile Menu Button -->
            <button id="mobile-menu-toggle" class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition" aria-label="Toggle navigation menu" aria-controls="header-nav">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            </button>
            
            <!-- Navigation Menu -->
            <nav id="header-nav" class="hidden md:flex flex-grow mx-8">
                <jdoc:include type="modules" name="header-nav" style="raw" />
            </nav>
            
            <!-- Right Actions (Search & Login) -->
            <div class="flex items-center gap-2 md:gap-3">
                <!-- Search Module -->
                <div class="hidden lg:block">
                    <jdoc:include type="modules" name="header-search" style="raw" />
                </div>
                
                <!-- Mobile Search Toggle -->
                <button id="mobile-search-toggle" class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition" aria-label="Open search">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                </button>
                
                <!-- Login Module -->
                <div class="hidden md:block">
                    <jdoc:include type="modules" name="header-login" style="raw" />
                </div>
            </div>
        </div>
        
        <!-- Mobile Menu (Hidden by default) -->
        <nav id="mobile-menu" class="hidden md:hidden border-t border-gray-200 py-4">
            <jdoc:include type="modules" name="header-nav" style="raw" />
        </nav>
        
        <!-- Mobile Search (Hidden by default) -->
        <div id="mobile-search" class="hidden lg:hidden border-t border-gray-200 py-4">
            <jdoc:include type="modules" name="header-search" style="raw" />
        </div>
    </div>
</header>

<script>
(function() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileSearchToggle = document.getElementById('mobile-search-toggle');
    const mobileSearch = document.getElementById('mobile-search');
    
    // Mobile menu toggle
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            this.setAttribute('aria-expanded', mobileMenu.classList.contains('hidden') ? 'false' : 'true');
        });
    }
    
    // Mobile search toggle
    if (mobileSearchToggle && mobileSearch) {
        mobileSearchToggle.addEventListener('click', function() {
            mobileSearch.classList.toggle('hidden');
            this.setAttribute('aria-expanded', mobileSearch.classList.contains('hidden') ? 'false' : 'true');
        });
    }
})();
</script>
