/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Maejo Template - Main JavaScript File
 * Initializes core template functionality
 */

(function() {
    'use strict';
    
    // Template namespace
    const Maejo = window.Maejo || {};
    
    /**
     * Initialize template on DOM ready
     */
    Maejo.init = function() {
        console.log('Maejo Template initialized');
        
        // Initialize mobile menu
        if (typeof Maejo.MobileMenu !== 'undefined') {
            Maejo.MobileMenu.init();
        }
        
        // Initialize language switcher
        if (typeof Maejo.LanguageSwitcher !== 'undefined') {
            Maejo.LanguageSwitcher.init();
        }
        
        // Initialize scroll-to-top button
        Maejo.initScrollToTop();
        
        // Initialize accessibility
        Maejo.initAccessibility();
    };
    
    /**
     * Scroll to top button functionality
     */
    Maejo.initScrollToTop = function() {
        const button = document.getElementById('scroll-to-top');
        if (!button) return;
        
        // Show/hide button based on scroll
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                button.classList.remove('hidden');
            } else {
                button.classList.add('hidden');
            }
        });
        
        // Scroll on click
        button.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };
    
    /**
     * Accessibility enhancements
     */
    Maejo.initAccessibility = function() {
        // Add focus styles for keyboard navigation
        const buttons = document.querySelectorAll('a, button, input, select, textarea');
        buttons.forEach(function(button) {
            button.addEventListener('focus', function() {
                this.classList.add('outline');
            });
            button.addEventListener('blur', function() {
                this.classList.remove('outline');
            });
        });
        
        // Handle skip to content link
        const skipLink = document.querySelector('a[href="#main-content"]');
        if (skipLink) {
            skipLink.addEventListener('click', function(e) {
                e.preventDefault();
                const mainContent = document.getElementById('main-content');
                if (mainContent) {
                    mainContent.focus();
                    mainContent.scrollIntoView();
                }
            });
        }
    };
    
    /**
     * Utility: Add event listener to multiple elements
     */
    Maejo.on = function(selector, event, callback) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(function(element) {
            element.addEventListener(event, callback);
        });
    };
    
    /**
     * Utility: DOM ready check
     */
    Maejo.ready = function(callback) {
        if (document.readyState !== 'loading') {
            callback();
        } else {
            document.addEventListener('DOMContentLoaded', callback);
        }
    };
    
    // Initialize when DOM is ready
    Maejo.ready(function() {
        Maejo.init();
    });
    
    // Export to global scope
    window.Maejo = Maejo;
})();

// Smooth scroll behavior for all internal links
document.addEventListener('click', function(e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
});
