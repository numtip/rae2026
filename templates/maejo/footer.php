<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Footer Layout Component
 * Renders the main footer with 6 module positions:
 * - footer-brand (Logo, description, social)
 * - footer-links-1 (Quick Links)
 * - footer-links-2 (Services Menu)
 * - footer-links-3 (Knowledge Hub - desktop only)
 * - footer-contact (Contact Information)
 * - footer-bottom (Copyright & Legal)
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;

?>
<footer id="footer-section" class="bg-gray-900 text-white" role="contentinfo">
    <div class="container mx-auto px-4 py-12">
        
        <!-- Footer Main Content Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
            
            <!-- Brand Column (20% on desktop) -->
            <div class="footer-brand-column">
                <h3 class="sr-only">Brand Information</h3>
                <jdoc:include type="modules" name="footer-brand" style="raw" />
            </div>
            
            <!-- Links Column 1: Quick Links (20% on desktop) -->
            <div class="footer-links-column-1">
                <h3 class="sr-only">Quick Links</h3>
                <jdoc:include type="modules" name="footer-links-1" style="raw" />
            </div>
            
            <!-- Links Column 2: Services (20% on desktop) -->
            <div class="footer-links-column-2">
                <h3 class="sr-only">Services</h3>
                <jdoc:include type="modules" name="footer-links-2" style="raw" />
            </div>
            
            <!-- Links Column 3: Knowledge Hub (20% on desktop, hidden on mobile) -->
            <div class="footer-links-column-3 hidden lg:block">
                <h3 class="sr-only">Knowledge Hub</h3>
                <jdoc:include type="modules" name="footer-links-3" style="raw" />
            </div>
            
            <!-- Contact Column (20% on desktop) -->
            <div class="footer-contact-column">
                <h3 class="sr-only">Contact Information</h3>
                <jdoc:include type="modules" name="footer-contact" style="raw" />
            </div>
            
        </div>
        
        <!-- Divider -->
        <div class="border-t border-gray-700 pt-8">
            
            <!-- Footer Bottom: Copyright & Legal (Full width) -->
            <div class="footer-bottom-content text-center sm:text-left">
                <h3 class="sr-only">Copyright and Legal</h3>
                <jdoc:include type="modules" name="footer-bottom" style="raw" />
            </div>
            
            <!-- To Top Button -->
            <div id="to-top-button" class="mt-6 text-center sm:text-right">
                <button id="scroll-to-top" 
                        class="inline-block px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent/90 transition font-medium text-sm"
                        aria-label="Scroll back to top">
                    <span class="flex items-center gap-2 justify-center sm:justify-start">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                        </svg>
                        Back to Top
                    </span>
                </button>
            </div>
        </div>
        
    </div>
</footer>

<script>
(function() {
    const scrollButton = document.getElementById('scroll-to-top');
    const toTopButton = document.getElementById('to-top-button');
    
    if (scrollButton && toTopButton) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                toTopButton.style.opacity = '1';
                toTopButton.style.visibility = 'visible';
            } else {
                toTopButton.style.opacity = '0';
                toTopButton.style.visibility = 'hidden';
            }
        });
        
        // Scroll to top on click
        scrollButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Initial state
        toTopButton.style.opacity = '0';
        toTopButton.style.visibility = 'hidden';
        toTopButton.style.transition = 'opacity 0.3s ease';
    }
})();
</script>
