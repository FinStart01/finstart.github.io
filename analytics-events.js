(function () {
  'use strict';

  // FinStart analytics instrumentation.
  // This file is additive: it observes existing UI actions and does not
  // change the site's navigation, lesson content, calculator, quiz or auth.

  function hasAnalyticsConsent() {
    try {
      return localStorage.getItem('fs_analytics_consent') === 'granted';
    } catch (error) {
      return false;
    }
  }

  function trackFinStartEvent(eventName, parameters) {
    if (!hasAnalyticsConsent() || typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, parameters || {});
  }

  // Track internal section navigation in this single-page website.
  if (typeof window.showPage === 'function') {
    var originalShowPage = window.showPage;
    window.showPage = function (name) {
      var result = originalShowPage.apply(this, arguments);
      trackFinStartEvent('section_viewed', {
        section_name: String(name || 'unknown')
      });
      return result;
    };
  }

  // Track lesson openings and genuine scroll-to-end completion.
  var activeLesson = null;
  var activeLessonCompleted = false;

  if (typeof window.openLesson === 'function') {
    var originalOpenLesson = window.openLesson;
    window.openLesson = function (id) {
      var result = originalOpenLesson.apply(this, arguments);
      var titleElement = document.getElementById('ld-title');
      activeLesson = {
        id: String(id || 'unknown'),
        title: titleElement ? titleElement.textContent.trim() : 'Unknown lesson'
      };
      activeLessonCompleted = false;
      trackFinStartEvent('lesson_started', {
        lesson_id: activeLesson.id,
        lesson_title: activeLesson.title
      });
      return result;
    };
  }

  if (typeof window.closeLesson === 'function') {
    var originalCloseLesson = window.closeLesson;
    window.closeLesson = function () {
      var result = originalCloseLesson.apply(this, arguments);
      activeLesson = null;
      activeLessonCompleted = false;
      return result;
    };
  }

  function installLessonCompletionTracking() {
    var drawer = document.getElementById('lesson-drawer');
    if (!drawer || drawer.dataset.finstartAnalyticsBound === 'true') return;
    drawer.dataset.finstartAnalyticsBound = 'true';

    drawer.addEventListener('scroll', function () {
      if (!activeLesson || activeLessonCompleted) return;
      if (!drawer.classList.contains('active')) return;

      var hasScrollableContent = drawer.scrollHeight > drawer.clientHeight + 40;
      var reachedEnd = drawer.scrollTop + drawer.clientHeight >= drawer.scrollHeight - 80;

      if (hasScrollableContent && drawer.scrollTop > 0 && reachedEnd) {
        activeLessonCompleted = true;
        trackFinStartEvent('lesson_completed', {
          lesson_id: activeLesson.id,
          lesson_title: activeLesson.title
        });
      }
    }, { passive: true });
  }

  // Count one calculator use when a visitor first changes a calculator input.
  function installCalculatorTracking() {
    var calculatorInputs = ['c-start', 'c-month', 'c-rate', 'c-yrs'];
    calculatorInputs.forEach(function (id) {
      var input = document.getElementById(id);
      if (!input || input.dataset.finstartAnalyticsBound === 'true') return;
      input.dataset.finstartAnalyticsBound = 'true';
      input.addEventListener('change', function () {
        if (window.__finstartCalculatorTracked) return;
        window.__finstartCalculatorTracked = true;
        trackFinStartEvent('calculator_used', {
          calculator_name: 'Investment Growth Calculator'
        });
      });
    });
  }

  // Track completion only when the existing quiz displays its result.
  if (typeof window.generateProfile === 'function') {
    var originalGenerateProfile = window.generateProfile;
    window.generateProfile = function () {
      var result = originalGenerateProfile.apply(this, arguments);
      var resultElement = document.getElementById('quiz-result');
      if (resultElement && resultElement.classList.contains('active') &&
          !window.__finstartQuizCompletionTracked) {
        window.__finstartQuizCompletionTracked = true;
        trackFinStartEvent('quiz_completed', {
          quiz_name: 'Investor Profile Quiz'
        });
      }
      return result;
    };
  }

  function installFinStartAnalyticsObservers() {
    installLessonCompletionTracking();
    installCalculatorTracking();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installFinStartAnalyticsObservers);
  } else {
    installFinStartAnalyticsObservers();
  }
})();
