# tomato-exporter

A simple script and docker container that provides JSON data from FreshTomato routers.
This was created so I can display a few basic statistics of my Netgear R7000
router running [FreshTomato firmware](https://freshtomato.org/) on my [Homepage](https://gethomepage.dev/) dashboard.

## Usage

### Customising the data

To see the raw data that is parsed by this script, cURL (or go to in your web browser) `https://<HOST>/update.cgi?_http_id=<HTTP_ID>&exec=devlist`, using http or https as needed. 
You can then access these values within the `parseTomatoToJSON` function in order to customise the values which are exposed.

### Config

The script expects the following environment variables to be set:
 - `HOST`: the ip or hostname of the FreshTomato router
 - `HTTP_ID`: the `http_id` that can be found by inspecting the source code of the 
 FreshTomato web UI (Administration > Admin Access, within the \<script> in \<head>).
 - `USERNAME`, `PASSWORD`: the username and password you use to log into the FT UI.


### Build

This script can be run on bare-metal or within a Docker container by building an image with the Dockerfile.

#### Bare-metal

Set the required environment variables (info [here](https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs)) and run the script with NodeJS:

    node index.js

#### Docker

Once you have customised the script to your liking, build the Docker image:

    docker build -t tomato-exporter .

Then run the container, either with `docker run`:

    docker run -d -p 8080:8080 -e HOST=192.168.0.1 \
    -e HTTP_ID=a1A2b3B4c5C6d7D \
    -e USERNAME=root \
    -e PASSWORD=changeme \
    --name tomato-exporter-app tomato-exporter

or create a Docker Compose file:

    services:
      tomato-exporter:
        image: tomato-exporter:latest
        restart: unless-stopped
        ports:
          - 8080:8080
        environment:
          HOST: 192.168.0.1
          HTTP_ID: a1A2b3B4c5C6d7D
          USERNAME: root
          PASSWORD: changeme

and run with `docker compose up -d`.

# Credits

As FreshTomato has no public facing API documented anywhere that I could find, 
I owe massive thanks to the folks at Home Assistant ([code here](https://github.com/home-assistant/core/tree/dev/homeassistant/components/tomato)) who wrote an integration 
for their platform, and also [ha-freshtomato](https://github.com/mx5gr/ha-freshtomato), another integration for Home Assistant.
