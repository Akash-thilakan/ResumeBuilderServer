// 1. import json server
const JSONServer = require('json-server')

//2.create a server for running json file
const rBuilderServer = JSONServer.create()

//3.create a middle ware
const middleware = JSONServer.defaults()

//4.import db.json file
const router = JSONServer.router("db.json")

//5.define port to run the server
const PORT = 3000 || process.env.PORT

//6.use middleware
rBuilderServer.use(middleware)

//7.use Router
rBuilderServer.use(router)

//8.tell server tolisten for the client request
rBuilderServer.listen(PORT, () => {
    console.log(`Resume Builde started at port ${PORT}`)
});