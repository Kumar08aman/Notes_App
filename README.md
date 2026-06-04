# Notes App

A simple full-stack Notes Application built using React and Node.js.

## Features

Create Notes
View Notes
View Full Note Details
Update Notes
Delete Notes

## Tech Stack

### Frontend

React
Axios
CSS

### Backend

Node.js
Express.js
CORS

## Project Structure

text
client/
server/

## Backend Setup

bash
cd server
npm install
npm start

Runs on:

text http://localhost:5000


## Frontend Setup

bash
cd client
npm install
npm run dev

Runs on:

text http://localhost:5173


## API Endpoints

### Get All Notes

http GET /api/notes


### Get Note By ID

http GET /api/notes/:id


### Create Note

http POST /api/notes

### Update Note

http PUT /api/notes/:id


### Delete Note

http DELETE /api/notes/:id

## Data Storage

Notes are stored in a local JSON file (`notes.json`).

## Assumptions

No database is used.
Notes are stored locally in JSON format.
IDs are generated using timestamps.

## SCREENSHOT
![alt text](image.png)