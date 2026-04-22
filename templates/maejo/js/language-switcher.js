/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Maejo Template - Language Switcher
 * Handles language switching between Thai and English
 */

(function() {
    'use strict';
    
    const Maejo = window.Maejo || {};
    
    /**
     * Language Switcher Module
     */
    Maejo.LanguageSwitcher = {
        config: {
            switchBtn: '#lang-switch',
            storageKey: 'maejo_language',
            defaultLanguage: 'th-TH',
            languages: {
                'th-TH': { code: 'th', label: 'ไทย', flag: '🇹🇭' },
                'en-GB': { code: 'en', label: 'English', flag: '🇬🇧' }
            }
        },
        
        init: function() {
            const btn = document.querySelector(this.config.switchBtn);
            if (!btn) {
                console.warn('Language switch button not found');
                return;
            }
            
            // Get current language from document
            const currentLang = document.documentElement.lang || this.config.defaultLanguage;
            
            // Update button label
            this.updateButtonLabel(btn, currentLang);
            
            // Handle click
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchLanguage();
            });
        },
        
        getCurrentLanguage: function() {
            // Check localStorage first
            const stored = localStorage.getItem(this.config.storageKey);
            if (stored) return stored;
            
            // Check HTML lang attribute
            const docLang = document.documentElement.lang;
            if (docLang) return docLang;
            
            // Default to Thai
            return this.config.defaultLanguage;
        },
        
        getNextLanguage: function(current) {
            return current === 'th-TH' ? 'en-GB' : 'th-TH';
        },
        
        switchLanguage: function() {
            const current = this.getCurrentLanguage();
            const next = this.getNextLanguage(current);
            
            // Store preference
            localStorage.setItem(this.config.storageKey, next);
            
            // Build language switch URL
            const url = this.buildLanguageSwitchUrl(next);
            
            // Redirect
            if (url) {
                window.location.href = url;
            }
        },
        
        buildLanguageSwitchUrl: function(language) {
            const url = new URL(window.location);
            const params = new URLSearchParams(url.search);
            
            // Set language parameter (adjust based on your Joomla language URL structure)
            params.set('lang', language);
            
            url.search = params.toString();
            return url.toString();
        },
        
        updateButtonLabel: function(btn, language) {
            const config = this.config.languages[language];
            if (config) {
                const nextLang = this.getNextLanguage(language);
                const nextConfig = this.config.languages[nextLang];
                btn.textContent = nextConfig ? nextConfig.label : (nextLang === 'th-TH' ? 'ไทย' : 'English');
                btn.title = `Switch to ${nextConfig ? nextConfig.label : 'another language'}`;
            }
        }
    };
    
    // Export to global scope
    window.Maejo = Maejo;
})();
