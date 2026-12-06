import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import RankingBoard from './components/RankingBoard.vue'
import BrandCompare from './components/BrandCompare.vue'
import ScenarioSelector from './components/ScenarioSelector.vue'
import BrandProfileCard from './components/BrandProfileCard.vue'
import AffiliateLink from './components/AffiliateLink.vue'
import DataVisualizer from './components/DataVisualizer.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import RelatedReading from './components/RelatedReading.vue'
import BrandRecommendations from './components/BrandRecommendations.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('RankingBoard', RankingBoard)
    app.component('BrandCompare', BrandCompare)
    app.component('ScenarioSelector', ScenarioSelector)
    app.component('BrandProfileCard', BrandProfileCard)
    app.component('AffiliateLink', AffiliateLink)
    app.component('DataVisualizer', DataVisualizer)
    app.component('PagefindSearch', PagefindSearch)
    app.component('RelatedReading', RelatedReading)
    app.component('BrandRecommendations', BrandRecommendations)
  }
}
