// ** Navigation sections imports
import apps from './apps'
import pages from './pages'
import forms from './forms'
import tables from './tables'
import others from './others'
import dashboards from './dashboards'
import uiElements from './ui-elements'
import chartsAndMaps from './charts-maps'

// ** Merge & Export
// Dashboards already include Medicine group
export default [...dashboards, ...apps.filter(m => m.id !== 'medicine'), ...pages, ...uiElements, ...forms, ...tables, ...chartsAndMaps, ...others]
