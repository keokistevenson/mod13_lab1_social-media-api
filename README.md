# Reflection Questions
## Why is it important to whitelist IP addresses in a real-world production environment? What are the risks of allowing connections from anywhere (0.0.0.0/0)?

Whitelisting means you are restricting all but specified IP Addresses--these are known and trusted addresses adn restricting all else. 

Allowing connections from 0.0.0.0/0 is allowing any and everyone. It opens exposure to everyone. Its like saying test me out and see if my other defenses worked, rather than saying I'm going to create great defenses but just in case I'll narrow the window of people who have access.

Some risks includes exposure to brute-force attempts, credential leaks, and accidental access from untrusted systems.

## What is the purpose of the dotenv package? What other methods could you use to manage environment variables in a production environment (e.g., in a cloud hosting service)?

The dotenv package loads environment variables from a .env file into process.env. This lets us hide sensitive values such as connection strings (which contain passwords) rather than hardcoding them. Code is often pushed to GitHub so env files allows us to keep these values secret and local.


## If your application failed to connect, what are the first few steps you would take to debug the issue?

First, I would check that the .env file exists and that the variable name matches the code exactly, such as MONGODB_URI vs MONGO_URI which we have seen several times in class this week.

I would verify that the connection string is correct including the username, password, and cluster / db name. I would also check the error messages.