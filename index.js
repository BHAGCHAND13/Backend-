require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

const githubData = {
  "login": "BHAGCHAND13",
  "id": 191875612,
  "node_id": "U_kgDOC2_KHA",
  "avatar_url": "https://avatars.githubusercontent.com/u/191875612?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/BHAGCHAND13",
  "html_url": "https://github.com/BHAGCHAND13",
  "followers_url": "https://api.github.com/users/BHAGCHAND13/followers",
  "following_url": "https://api.github.com/users/BHAGCHAND13/following{/other_user}",
  "gists_url": "https://api.github.com/users/BHAGCHAND13/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/BHAGCHAND13/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/BHAGCHAND13/subscriptions",
  "organizations_url": "https://api.github.com/users/BHAGCHAND13/orgs",
  "repos_url": "https://api.github.com/users/BHAGCHAND13/repos",
  "events_url": "https://api.github.com/users/BHAGCHAND13/events{/privacy}",
  "received_events_url": "https://api.github.com/users/BHAGCHAND13/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 11,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-12-16T13:42:29Z",
  "updated_at": "2025-09-13T12:56:55Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/index', (req , res)=>{
   res.send('bhagchanddhavale')
})
app.get('/login' , (req , res)=>{
    res.send('<h1> please login the form it mandetory </h1>')
})

app.get('/GitHub' , (req , res)=>{
    res.json(githubData)
})

app.listen(port ,  () => {
  console.log(`Example app listening on port ${port}`)
})
