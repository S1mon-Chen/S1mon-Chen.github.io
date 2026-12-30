---
title: Distributed Bookstore
description: A bookstore with queued checkout and book suggestions from a social graph.
contribution: Connected Kafka checkout requests to inventory and order services, tested transaction rollback, and used Neo4j to recommend books based on friends’ purchases.
order: 2
selected: true
course: SE3353
source: https://github.com/S1mon-Chen/CHP-fa26/tree/main/assignments/bookstore
tools: [Java, Kafka, Neo4j]
cover: ../../assets/bookstore.png
tint: green
---

What happens when an online store deducts inventory and then fails to create the order? I used a bookstore project for my application architecture course to explore that failure across two databases.

## Following an order

1. The storefront accepts a cart and returns a queue ID. Kafka carries the checkout request to a consumer.
2. The checkout service uses Seata to coordinate the inventory and order services. Each service writes to its own MySQL database.
3. Once the transaction finishes, the store clears the affected cache entries and sends the outcome to the browser through server-sent events.

The checkout page can deliberately fail the order write. The [rollback demonstration](https://github.com/S1mon-Chen/CHP-fa26/blob/main/assignments/bookstore/evidence/06-seata.png) compares the stock count before checkout, after the deduction, and after rollback.

## What friends are reading

A separate feature uses a small Neo4j graph of friendships and sample purchases. The recommendation query counts distinct friends who bought each book. It then checks the reader’s actual orders in MySQL to filter out books they already own.
