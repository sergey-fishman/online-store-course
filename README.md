This is a student project for educational purposes only. The main goal of this project is to create a javascript full-stack web application 
and use it as a test subject, eventually adding new features, designing test cases, running tests and fixing bugs. The basis of the app has been already developed. 
There is a source code in this repository called "First stable release" version 1.0.0. "Stable" is rather a conditional term here, because actually this release is quite raw.
Nonetheless, it starts, it runs, it works.

Test docs spreadsheets [online-store UI STD](https://docs.google.com/spreadsheets/d/1eWcB8NAHsWT7GA34w8zALdLGB6wpo-j18eokm0U6l3Q/edit?usp=sharing) for GUI tests will be gradually filled out.

### Update notes

28 Dec, 2026 v1.2.0
- added show password feature

28 Dec, 2026 v1.1.0
- added client and server form validation for all three modal windows
- added client and server form validation for authentication

25 Dec, 2026 v1.0.4
- fixed a bug where all device items on the Shop page have a title "Samsung"
- fixed a bug where uncaught runtime Axios Errors overlay apeared on the web-page when navigating to non-existing device page

24 Dec, 2026 v1.0.3
- fixed a bug where an authorized user without the admin role can use the Admin panel and its functions
- fixed a bug where a user cannot log out because token was not deleted from local storage
- fixed a bug where a user cannot log in again after logging out unless reloading the page

23 Dec, 2026 v1.0.2
- fix: added error and alert messages if server is not available

19 Dec, 2026 v1.0.1
- Fixed Uncaught (in promise) AxiosError on the web-page when starting the client

19 Dec, 2026 v1.0.0
- First release
