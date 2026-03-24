import Theme from 'vitepress/theme-without-fonts'
import { defineAsyncComponent } from 'vue'
import './styles/custom.css'
import './styles/vars.css'

// Import custom layout
import CustomLayout from './CustomLayout.vue'

// Import custom components
import BuyMeCoffee from './components/BuyMeCoffee.vue'

// Async components for better code splitting and smaller main bundle
const QuizComponent = defineAsyncComponent(() => import('./components/QuizComponent.vue'))
const ProgressBar = defineAsyncComponent(() => import('./components/ProgressBar.vue'))
const ConceptGrid = defineAsyncComponent(() => import('./components/ConceptGrid.vue'))
const ConceptCard = defineAsyncComponent(() => import('./components/ConceptCard.vue'))
const PowerInterestGrid = defineAsyncComponent(() => import('./components/PowerInterestGrid.vue'))
const TriangleViz = defineAsyncComponent(() => import('./components/TriangleViz.vue'))
const FlashcardCarousel = defineAsyncComponent(() => import('./components/FlashcardCarousel.vue'))
const AudioPlayer = defineAsyncComponent(() => import('./components/AudioPlayer.vue'))

export default {
  extends: Theme,
  Layout: CustomLayout,
  enhanceApp({ app, router }) {
    // Register global components
    app.component('QuizComponent', QuizComponent)
    app.component('ProgressBar', ProgressBar)
    app.component('ConceptGrid', ConceptGrid)
    app.component('ConceptCard', ConceptCard)
    app.component('PowerInterestGrid', PowerInterestGrid)
    app.component('TriangleViz', TriangleViz)
    app.component('FlashcardCarousel', FlashcardCarousel)
    app.component('BuyMeCoffee', BuyMeCoffee)
    app.component('AudioPlayer', AudioPlayer)

    // Scroll to top on route change
    if (router && typeof window !== 'undefined') {
      router.onAfterRouteChanged = () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
    }
  }
}
