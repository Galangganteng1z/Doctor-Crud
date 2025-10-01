// ** Navigation sections imports
import apps from './apps'
import pages from './pages'
import forms from './forms'
import tables from './tables'
import others from './others'
import dashboards from './dashboards'
import uiElements from './ui-elements'
import chartsAndMaps from './charts-maps'
import medicalRecords from './medical-records'
import profile from './profile'
import setups from './setup'

// ** Merge & Export
export default [...dashboards, ...profile, ...medicalRecords, ...setups, ...apps.filter(m => m.id !== 'medicine'), ...apps, ...pages, ...uiElements, ...forms, ...tables, ...chartsAndMaps, ...others]
