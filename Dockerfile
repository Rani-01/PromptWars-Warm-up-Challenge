# Use the lightweight Nginx image
FROM nginx:alpine

# Copy the static HTML, CSS, and JS files to Nginx's serving directory
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/
COPY agents.md /usr/share/nginx/html/

# Expose port 80 (Cloud Run will route traffic here)
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
