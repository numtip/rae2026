/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Maejo Template - Mobile Menu Handler
 * Manages mobile menu toggle and responsive behavior
 */

(function() {
    'use strict';
    
    const Maejo = window.Maejo || {};
    
    /**
     * Mobile Menu Module
     */
    Maejo.MobileMenu = {
        config: {
            toggleBtn: '#mobile-menu-toggle',
            mobileMenu: '#mobile-menu',
            breakpoint: 768 // md breakpoint in pixels
        },
        
        init: function() {
            const toggle = document.querySelector(this.config.toggleBtn);
            const menu = document.querySelector(this.config.mobileMenu);
            
            if (!toggle || !menu) {
                console.warn('Mobile menu elements not found');
                return;
            }
            
            // Toggle menu on button click
            toggle.addEventListener('click', () => this.toggleMenu(menu, toggle));
            
            // Close menu when a link is clicked
            const menuLinks = menu.querySelectorAll('a');
            menuLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMenu(menu, toggle));
            });
            
            // Close menu on window resize if viewport is large
            window.addEventListener('resize', () => {
                if (window.innerWidth >= this.config.breakpoint) {
                    this.closeMenu(menu, toggle);
                }
            });
            
            // Handle keyboard escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.closeMenu(menu, toggle);
                }
            });
        },
        
        toggleMenu: function(menu, toggle) {
            const isHidden = menu.classList.contains('hidden');
            
            if (isHidden) {
                this.openMenu(menu, toggle);
            } else {
                this.closeMenu(menu, toggle);
            }
        },
        
        openMenu: function(menu, toggle) {
            menu.classList.remove('hidden');
            toggle.setAttribute('aria-expanded', 'true');
            
            // Add animation
            menu.style.animation = 'slideDown 0.3s ease-out';
        },
        
        closeMenu: function(menu, toggle) {
            menu.classList.add('hidden');
            toggle.setAttribute('aria-expanded', 'false');
        }
    };
    
    // Export to global scope
    window.Maejo = Maejo;
})();

// CSS animation for slide down (add to style tag or external CSS)
if (!document.querySelector('style[data-maejo="menu-animations"]')) {
    const style = document.createElement('style');
    style.setAttribute('data-maejo', 'menu-animations');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}
