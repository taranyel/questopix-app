# Questopix Backend

## Running app with Docker

1. Make sure you have Docker installed on your machine.
2. For running it either go to ```docker-compose.yml``` and run service or you can do it with this command:
   <br>```docker compose up --build```</br>

All services come with healthchecks so the startup is a bit longer.

### Keycloak 

I preconfigured Keycloak with keycloak/realm-export.json file
- Check it out for more information about realm configuration. <b>It has preconfigured public and private client and user.</b>
- This configuration is used with the docker-configured service in docker-compose.yml file.
- How to get access token:
  ![postman](../img/access-token.png)

- Callback URL: https://oauth.pstmn.io/v1/callback
- Auth URL: http://localhost:8080/realms/questopix/protocol/openid-connect/auth
- Access Token URL: http://localhost:8080/realms/questopix/protocol/openid-connect/token
- Client ID: questopix-frontend
- Client Secret: leave blank
- Scope: openid profile email



## How to run and test backend application on local environment

<b>IMPORTANT! For local run please use local config (```application-local.yml```) with the following VM option ```-Dspring.profiles.active=local``` </b>

1. ### Maven

    <b>Intellij Idea uses Bundled Maven so you can skip this part if you use this IDE. 
    But you still can download and use your own maven in Intellij. 
    You can set it up in File -> Settings -> Build Tools -> Maven.</b>
    <br></br>
    1. Install maven from here https://maven.apache.org/download.cgi, extract files from archive.
    2. Add the ```bin``` directory of the created directory ```apache-maven-3.9.11``` to the ```PATH``` environment variable.
    3. Set the ```MAVEN_HOME``` environment variable to the path of your maven installation.
    4. The result should look similar to:
        <br>MAVEN_HOME: /apache-maven-3.9.11
        <br>PATH: /apache-maven-3.9.11/bin</br>
    
   You should restart your computer after editing environment variables.

2. ### OpenJDK

   <b>If you use Intellij Idea you can download jdk easily in the File -> Project Structure -> SDK.</b>
   <br></br>
    1. Install OpenJDK 17 from here https://jdk.java.net/archive/, extract files from archive.
    2. Add the ```bin``` directory of the created directory ```jdk-17``` to the ```PATH``` environment variable.
    3. Set the ```JAVA_HOME``` environment variable to the path of your jdk installation.
    4. The result should look similar to:
        <br>JAVA_HOME: /jdk-17
        <br>PATH: /jdk-17/bin</br>
    
   You should restart your computer after editing environment variables.

3. ### Docker

    You have to install and run Docker Desktop. 
    You will find all information you need on this link https://docs.docker.com/desktop/setup/install/windows-install/.
    When you have Docker Desktop running, go to ```backend/questopix-application/src/main/resources/docker-compose.yml```
    and run all services in there. If everything was done correctly, you will see successfully started and running containers.

4. ### PostgreSQL

    For database connection you have to install PostgreSQL and run pgAdmin4, use this link https://www.postgresql.org/download/.
    In pgAdmin4 set your postgres username and password then create a new database, name it ```questopix_db```.

5. ### Build and run application

    Firstly trigger maven build with this command in ```/backend``` directory:
    <br>```mvn clean install```</br>
    <br></br>
    <br>After successful build go to ```/questopix-application``` directory. You can run application with this command. Do not forget to pass your values:
    <br>```mvn spring-boot:run "-Dspring-boot.run.jvmArguments=-Ddb-username=your_db_username -Ddb-password=your_db_password -Dclient-secret=your_client_secret -Dclient-id=questopix-client"```</br>
    <br></br>
    <br><b>If you use Intellij Idea, you can pass these JVM arguments to the run configuration.</b>
    To access backend protected endpoints add an ```Authorization``` header to your request and set the value like this ```Bearer your_access_token```.
    In Postman you can set Auth Type to <b>OAuth 2.0</b> in the Authorization tab and pass your token there. 
   
