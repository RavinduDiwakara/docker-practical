# base Image
FROM node:20-alpine


#working Directory
WORKDIR /app

#copy the package json
COPY package.json .

#Install the dependancies
RUN npm install

#copy the file
COPY . .

#run the app
CMD ["npm","start"]