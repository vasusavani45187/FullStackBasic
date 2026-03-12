import express from 'express'; //Server.

/*
json formatter: { https://jsonformatter.org/ } For reading apis.
cors npm: { https://www.npmjs.com/package/cors#usage }

npm run start.
*/

const app = express();

// app.get('/', (req, res) => {
//     res.send('Server is ready');
// })

//get a list of 5 jokes.

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: 'The Programmers Breakfast',
            content: '💻 Why do programmers prefer dark mode? 👉 Because light attracts bugs!'
        },
        {
            id: 2,
            title: 'Math Class Struggle',
            content: '📐 Why was the equal sign so humble? 👉 Because it knew it wasnt < or > anyone.'
        },
        {
            id: 3,
            title: 'The Forgetful Scientist',
            content: '🔬 Why cant you trust an atom? 👉 Because they make up everything!'
        },
        {
            id: 4,
            title: 'Elevator Humor',
            content: '🏢 Why dont elevators ever get tired? 👉 Because they always take things to the next level.'
        },
        {
            id: 5,
            title: 'The Lazy Skeleton',
            content: '💀 Why dont skeletons ever fight each other? 👉 They dont have the guts!'
        }
    ];
    res.send(jokes);
});

const port = process.env.PORT || 3000;
//port either comes form environment variables when you deploy or we can give it hardcoded. So, when we do 
//this, if we have environment variable file, take port from there or give it a hard coded port.
//If in localhost, if there is no environment variable, it will be served on 3000. But in production,
//it is 100% necessary that we get port from process.env, otherwise app will not run.

app.listen(port, () => {
    console.log(`Server at http://localhost:${port}`);
    }
);