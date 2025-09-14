const express = require('express')
require('dotenv').config()
const app = express()
const port = 3000

const gitdata = {
    "login": "priyarajak",
    "id": 72929067,
    "node_id": "MDQ6VXNlcjcyOTI5MDY3",
    "avatar_url": "https://avatars.githubusercontent.com/u/72929067?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/priyarajak",
    "html_url": "https://github.com/priyarajak",
    "followers_url": "https://api.github.com/users/priyarajak/followers",
    "following_url": "https://api.github.com/users/priyarajak/following{/other_user}",
    "gists_url": "https://api.github.com/users/priyarajak/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/priyarajak/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/priyarajak/subscriptions",
    "organizations_url": "https://api.github.com/users/priyarajak/orgs",
    "repos_url": "https://api.github.com/users/priyarajak/repos",
    "events_url": "https://api.github.com/users/priyarajak/events{/privacy}",
    "received_events_url": "https://api.github.com/users/priyarajak/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "PRIYA RAJAK",
    "company": null,
    "blog": "github.com/priyarajak",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": null,
    "twitter_username": null,
    "public_repos": 11,
    "public_gists": 0,
    "followers": 0,
    "following": 0,
    "created_at": "2020-10-15T13:54:36Z",
    "updated_at": "2025-09-05T11:17:58Z"
}
app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/github', (req, res) => {
    res.json(gitdata)
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`)
})
