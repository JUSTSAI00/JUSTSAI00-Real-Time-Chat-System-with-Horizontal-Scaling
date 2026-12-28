REAL-TIME CHAT SYSTEM WITH HORIZONTAL SCALING PROJECT BACKGROUND

1.  PROBLEM STATEMENT

Traditional chat applications often begin with a single backend server
that handles user authentication, message exchange, and other
communication tasks. As the number of users and simultaneous connections
increases, this architecture can become a bottleneck. A single server
may experience high CPU and memory usage, increased message-delivery
latency, and service interruptions when it fails.

A scalable chat system must support a growing number of concurrent users
while maintaining low-latency communication. It must also allow users
connected to different backend server instances to exchange messages
seamlessly.

The proposed project addresses this problem by developing a real-time
chat application using Node.js, Socket.IO, Redis, and MongoDB.
Horizontal scaling is achieved by running multiple backend instances and
using Redis to distribute real-time events between them. MongoDB stores
user and message data persistently.

The main problem addressed is how to maintain real-time communication as
the number of connected users and backend server instances increases.

2.  OVERVIEW OF THE PROJECT

The Real-Time Chat System with Horizontal Scaling is a web-based
messaging application that allows users to communicate instantly through
private and group conversations.

The application uses a distributed backend architecture rather than
depending on a single server. Multiple Node.js server instances handle
client connections, while Redis enables communication between those
instances. MongoDB stores user information, conversations, and message
history.

The frontend provides the user interface for registration, login,
conversations, and sending and receiving messages. Socket.IO enables
real-time, bidirectional communication between clients and servers.

The system is designed to demonstrate how a chat application can handle
increasing user traffic by adding more backend instances instead of
relying only on a more powerful single server.

PROPOSED FEATURES

-   User registration and authentication.
-   One-to-one and group messaging.
-   Real-time message sending and receiving.
-   Persistent message storage and chat history.
-   Online/offline status and typing indicators.
-   Communication across multiple backend instances using Redis.
-   Load balancing across backend instances.
-   Containerized deployment using Docker.

Note: These are proposed features. Describe them as implemented only
after they have been built and tested.

3.  EXISTING WORK AND LITERATURE REVIEW

Several existing systems, research papers, and open-source projects have
explored real-time messaging and horizontal scaling. Reviewing them
helps identify established techniques and the areas that the proposed
implementation can demonstrate.

3.1 Scalable Real-Time Chat Application Using Redis and WebSocket -
IEEE, 2025

This research paper describes a real-time chat architecture combining
WebSockets, Redis Pub/Sub, and Node.js. Its objective is to distribute
messages across multiple server instances while reducing communication
latency.

Relevance: It provides a directly comparable research baseline. The
proposed project should not claim that combining Redis and WebSockets
for horizontal chat scaling is a new invention. Instead, it can
implement the architecture and evaluate its performance under defined
test conditions.

Reference: https://doi.org/10.1109/ICCAMS65118.2025.11233999

3.2 Socket.IO Redis Adapter - Official Documentation

Socket.IO provides an official Redis adapter that forwards events
between multiple Socket.IO server instances using Redis Pub/Sub. This
allows clients connected to different servers to receive relevant
broadcasts.

Relevance: This provides the technical foundation for cross-server
communication in the proposed project. When HTTP long-polling is
enabled, sticky sessions are still required in a multi-server
deployment.

Reference: https://socket.io/docs/v4/redis-adapter/

3.3 Scalable Chat - Open-Source GitHub Project

This GitHub project demonstrates horizontally scalable WebSocket servers
using a stateful routing approach. Clients in the same room are routed
to the same WebSocket server, and additional server instances can be
created as required.

Relevance: It demonstrates that horizontal scaling can be implemented
through different architectural approaches, not only Redis Pub/Sub.
Comparing the approaches can help explain why the proposed project uses
a Redis adapter.

Reference: https://github.com/hpx7/scalable-chat

3.4 Scalable Signaling Protocol for Web Real-Time Communication - 2015

This research paper studies the scalability limitations of relying on a
single server for WebRTC signaling. It proposes a distributed approach
using a structured peer-to-peer topology based on a distributed hash
table.

Relevance: Although it focuses on WebRTC signaling rather than a
conventional chat application, it provides background on distributed
communication and the limitations of single-server architectures.

Reference: https://doi.org/10.1016/j.comcom.2015.03.009

3.5 WhatsApp System Architecture - Engineering Analysis

Engineering analysis of WhatsApp’s messaging infrastructure discusses
large-scale messaging, concurrency, fault isolation, partitioning, and
distributed system design.

Relevance: It provides an example of how production messaging systems
address scalability and reliability. WhatsApp uses a substantially
different production architecture, so it should be treated as a design
reference rather than an implementation identical to this project.

Reference: https://bytebytego.com/

4.  COMPARISON OF EXISTING WORK

Existing work: - IEEE chat application (2025) Main approach: Node.js,
WebSockets, and Redis Pub/Sub. Difference: Closely matches the proposed
architecture and provides a research comparison.

-   Socket.IO Redis Adapter Main approach: Redis Pub/Sub for
    cross-server event distribution. Difference: It is a technical
    component, not a complete chat application.

-   Scalable Chat (GitHub) Main approach: Stateful routing and multiple
    WebSocket servers. Difference: Its sample uses a different scaling
    approach from Redis Pub/Sub.

-   Distributed WebRTC signaling (2015) Main approach: Distributed hash
    table for signaling. Difference: Focuses on WebRTC session
    signaling, not conventional chat messaging.

-   WhatsApp architecture Main approach: Distributed messaging, fault
    isolation, and partitioning. Difference: Production-scale
    architecture using a different technology stack.

5.  RESEARCH GAP AND PROPOSED CONTRIBUTION

The existing work establishes that WebSockets, distributed server
instances, and message-broker technologies can support scalable
real-time communication. However, the reviewed implementations differ in
their features, architecture, persistence, and evaluation methods.

The proposed project will focus on developing an integrated chat
application with the following capabilities:

1.  User authentication and authorization.
2.  Persistent storage of conversations and messages using MongoDB.
3.  Real-time communication using Socket.IO.
4.  Cross-server event distribution using Redis.
5.  Load balancing across multiple backend instances.
6.  Performance evaluation under different user loads.
7.  Testing message delivery when multiple server instances are running.

PROPOSED CONTRIBUTION

The project will implement and evaluate an end-to-end horizontally
scalable chat system, comparing its behaviour in a single-server
configuration and a multiple-server configuration.

This is an implementation and evaluation contribution. It is not a claim
that the underlying scaling architecture is entirely new.

6.  IMPORTANT OBSERVATIONS

The project should avoid unsupported claims such as:

-   Redis-based chat scaling is a completely new concept.
-   The system supports millions of users without performance testing.
-   The proposed architecture is better than WhatsApp.

Instead, the project should demonstrate its own implementation, explain
its design decisions, and report actual measurements such as:

-   Message delivery latency.
-   Messages processed per second (throughput).
-   Number of concurrent connections.
-   CPU and memory usage.
-   Behaviour when a server instance fails.
-   Recovery and reconnection behaviour.

The full text of each research paper should be reviewed before making
detailed claims about its methodology or results. The literature review
should be updated if the sources cannot be accessed or if their contents
differ from the summaries above.