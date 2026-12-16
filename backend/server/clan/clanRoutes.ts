// @ts-ignore
import express from 'express'
import addClan from './add/addClan'
import listClans from './list/listClans'
import { deleteClan } from './delete/deleteClan'
import { viewClan } from './view/viewClan'
import { editClan } from './edit/editClan'
import { editClanField } from './edit/editClanField'

// Frontend: gitignored app/src/frontend-config.ts needs `clanApiURL = '/api/c'` beside safehouseApiURL.
const clanRoutes = express.Router()

clanRoutes.get('/', listClans)
clanRoutes.post('/', addClan)
clanRoutes.get('/:clanID', viewClan)
clanRoutes.post('/:clanID/field', editClanField)
clanRoutes.post('/:clanID', editClan)
clanRoutes.delete('/:clanID', deleteClan)

export default clanRoutes
