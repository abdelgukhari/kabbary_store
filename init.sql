-- Initialize the database with proper encoding
CREATE DATABASE watch_store WITH ENCODING 'UTF8';

-- Create extensions if needed
\c watch_store;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
