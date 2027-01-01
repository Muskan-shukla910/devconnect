# how to push code on github first time 
git init
git add .
git commit -m "Server created"

.gitignore(whatever you will write in this file . that will not track by github and won't be push on github)
create a remote repo on github
push all code to remote origion
 
what is diffrnce between package.json and package.lock.son and should I push these files on github if not tell me the reasoon ?? whyyy ??

order of routes matters a lot
write logic to handle GET POST DELETE PATCH UPDATE
read more middleware ? why do we need it 
how expresjs basically handles behind the scene
diffrence between app.use and app.all
write dummy auth middleware for admin.
write dummy user middleware for user routes,expect /user/login (without watching)
make a commit writing auth and user middleware
error Handling using app.use("/",(err,req,res,next)=>{});
pushed on github then code 

============================================================
# day 10
create a user Schema 
# important thing
first of all connect to your database then listen onto the server
once you db connected then you should app.listen onto the server
create a free clustur on mongodb atlus
install mongoose library
connect your application to the Database "Connection-url"/devetinder
Call the connectDb function and connect to the database before starting application on 7777
create a UserSchema and UserModel
create POST/signup API to add data to the database
Push some documents using API calls from postman
Error Handling using try,catch

# =========== day11===========================
diffrence between js object and json
add the express.json middlware to your app make your signup api dynmic to recieve data from the end user
make the signup api dynmic to receive data from the end user
User.findOne with duplicate email ids, which object returned
API- Get user by email
API-Feed API - GET/feed -get all the users from the database
API- Get user by ID
Create a delete user API
API- update a user
Explore the mongoose Documentation for Model methods
what are the options in Model.findOneAndUpdate method,explore more about it
API- update the user with email id



Explore Schema Types options
add require min max default lowercase trim 
create a custiom validate function for gender
Improve the db shecma-put all appropriate validations on each feild in Shema
Add timestamps to the userShema
add api level validation on Patch request & Signup post api
Add API validation for each field 
never trust on req.body

validate data in SIgnUp API
Install bcrpyt package
create password Hash using bcrpyt and save user using encrpted password
Createa login API
compare password and throw an errors if email or password is invalid

install cookie parser
just send a dummy cookie to the user 
create get/profile  API and check if you get the cookie back
install jsonWebToken
In login API, after email and password validation, create a JWT token and sent it to user 
read the cookies inside your profile API and find the logged in user
create userSchema method to get JWT
create userShema method to compare password(password)



