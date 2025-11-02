# Getting Started

before running:
make your own .env file with the following environment variables after you set up your own Brevo account
BREVO_API_KEY
EMAIL

then run:
npm install
then
cds serve

for testing:
npm run test

API endpoints

(admin), this is where you can try out the creation - I disabled it on the frontend
http://localhost:4004/galactic/sapcefarer/Spacefarers
example data:

{
"stardustCollection": 500,
"wormholeNavigationSkill": 9.33,
"originPlanet": "Pluto",
"spacesuitColor": "Black",
"name": "Marcell Kecskemety",
"email": "asdf@gmail.com"
}

(restricted endpoint)
http://localhost:4004/galactic/sapcefarer/SAPcefarers

App availability is on localhost:4004 ----> index.html
