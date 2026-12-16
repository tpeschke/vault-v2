// @ts-ignore
import express from 'express'
// @ts-ignore
import session from 'express-session'
// @ts-ignore
import passport from 'passport'
// @ts-ignore
import Auth0Strategy from 'passport-auth0'
// @ts-ignore
import bodyParser from 'body-parser'
// @ts-ignore
import cors from 'cors'
// @ts-ignore
import path from 'path'


import { Profile } from './interfaces/apiInterfaces'
import { Response, Request } from './interfaces/apiInterfaces'
import authRoutesWithoutPassword from './routes/authentication'
import query from './db/database'
import ensureSchema from './db/ensureSchema'
import userSQL from './v1/queries/user'
import userRoutes from './controllers/user/userRoutes'
import characterRoutes from './v1/controllers/view/viewCharacterRoutes'
import editCharacterRoutes from './v1/controllers/edit/editCharacterRouter'
import quickEditRoutes from './v1/controllers/quickEdit/quickEditRoutes'
import characterV2Routes from './v2/view/viewV2CharacterRoutes'
import addV2Routes from './v2/add/addV2CharacterRoutes'
import homeRoutes from './controllers/home/HomeRoutes'
import deleteV2Routes from './v2/delete/deleteV2CharacterRoutes'
import editV2Routes from './v2/edit/editV2CharacterRoutes'
import safehouseRoutes from './safehouse/safehouseRoutes'
import clanRoutes from './clan/clanRoutes'

import { NOTES_STROKE_OVER_REQUEST } from '@vault/common/interfaces/v2/page4/notesScene'
import { secret, domain, clientID, clientSecret, callbackURL, fakeAuth, server } from './server-config'

const app = express()
app.use(cors())
app.use(bodyParser.json({ limit: '10mb' }))

app.use(session({
    secret,
    resave: false,
    saveUninitialized: true
}))
app.use(passport.initialize());
app.use(passport.session());

passport.use(new Auth0Strategy({
    domain,
    clientID,
    clientSecret,
    callbackURL,
    scope: 'openid profile'
}, async (accessToken: string, refreshToken: string, extraParams: Object, profile: Profile, finishingCallback: Function) => {
    accessToken; refreshToken; extraParams;
    const { displayName, user_id: userID } = profile;
    const [user] = await query(userSQL.find, userID)
    if (!user) {
        await query(userSQL.create, [displayName, userID])
    }
    return finishingCallback(null, user.id)
}))

passport.serializeUser((id: any, done: any) => {
    done(null, id)
})
passport.deserializeUser(async (id: any, done: any) => {
    const [user] = await query(userSQL.findSession, id)
    done(null, user);
})

// ================================== \\
app.use(fakeAuth)

app.use('/auth', authRoutesWithoutPassword(passport))
app.use('/user', userRoutes)
app.use('/home', homeRoutes)

// v1
app.use('/getView', characterRoutes)
app.use('/edit', editCharacterRoutes)
app.use('/quickEdit', quickEditRoutes)

// v2
app.use('/v2/getView', characterV2Routes)
app.use('/v2', addV2Routes)
app.use('/v2/remove', deleteV2Routes)
app.use('/v2/edit', editV2Routes)
app.use('/api/s', safehouseRoutes)
// Frontend: gitignored app/src/frontend-config.ts needs clanApiURL = '/api/c' beside safehouseApiURL.
app.use('/api/c', clanRoutes)

app.use(express.static(__dirname + `/../../app/dist`));
app.all('/{*any}', (_: Request, response: Response) => {
    response.sendFile(path.join(__dirname + '/../../app/dist/index.html'))
})

app.use((
    err: { type?: string },
    request: { originalUrl?: string },
    response: { status: (code: number) => { json: (body: { success: false, message: string }) => void } },
    next: (error?: unknown) => void
) => {
    const pathOnly = (request.originalUrl ?? '').split('?')[0]
    if (err?.type === 'entity.too.large'
        && (/^\/v2\/edit\/[^/]+\/field\/?$/.test(pathOnly)
            || /^\/api\/s\/[^/]+\/field\/?$/.test(pathOnly)
            || /^\/api\/c\/[^/]+\/field\/?$/.test(pathOnly))) {
        response.status(413).json({ success: false, message: NOTES_STROKE_OVER_REQUEST })
        return
    }
    next(err)
})

// ================================== \\
async function start() {
    await ensureSchema()
    app.listen(server, () => {
        console.log(`Weep a thousand tears and you won't drown the desert ${server}`)
    })
}

start().catch((error) => {
    console.log(error)
})
