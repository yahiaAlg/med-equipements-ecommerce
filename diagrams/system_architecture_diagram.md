```mermaid
graph TB
subgraph ClientLayer["CLIENT LAYER"]
MobileApp["📱 Mobile App<br/>(iOS/Android)<br/>React Native"]
AdminWeb["💻 Admin Web Panel<br/>React.js"]
end

    subgraph CDN["CDN / STATIC ASSETS"]
        CDNService["☁️ CDN<br/>Images, Videos<br/>Static Files"]
    end

    subgraph APIGateway["API GATEWAY LAYER"]
        Gateway["🚪 API Gateway<br/>- Authentication<br/>- Rate Limiting<br/>- Load Balancing<br/>- Routing"]
    end

    subgraph AuthLayer["AUTHENTICATION & SECURITY"]
        Auth["🔐 Auth Service<br/>- JWT Tokens<br/>- OAuth 2.0<br/>- Session Mgmt"]
        Encryption["🔒 Encryption<br/>- TLS/SSL<br/>- Data Encryption"]
    end

    subgraph BackendServices["BACKEND SERVICES (Microservices)"]
        ProductService["📦 Product Service<br/>- CRUD Operations<br/>- Catalog Mgmt<br/>- Search"]
        InventoryService["📊 Inventory Service<br/>- Stock Management<br/>- Real-time Updates<br/>- Low Stock Alerts"]
        OrderService["🛒 Order Service<br/>- Order Processing<br/>- Status Tracking<br/>- Order History"]
        UserService["👤 User Service<br/>- User Profiles<br/>- Account Mgmt<br/>- Address Book"]
        CartService["🛍️ Cart Service<br/>- Cart Management<br/>- Session Handling"]
        NotificationService["📧 Notification Service<br/>- Email/SMS<br/>- Push Notifications<br/>- Order Updates"]
        PaymentService["💳 Payment Service<br/>- Payment Gateway<br/>- Transaction Mgmt<br/>- Invoicing"]
        SearchService["🔍 Search Service<br/>- Elasticsearch<br/>- Advanced Filters<br/>- Autocomplete"]
        AnalyticsService["📈 Analytics Service<br/>- Business Intelligence<br/>- Reports<br/>- Metrics"]
    end

    subgraph DataLayer["DATA LAYER"]
        MainDB["🗄️ Main Database<br/>PostgreSQL<br/>- Products<br/>- Orders<br/>- Users"]
        CacheDB["⚡ Cache Layer<br/>Redis<br/>- Session Data<br/>- Frequent Queries<br/>- Cart Data"]
        SearchDB["🔎 Search Database<br/>Elasticsearch<br/>- Product Index<br/>- Full-text Search"]
        FileStorage["📁 File Storage<br/>AWS S3 / Azure Blob<br/>- Product Images<br/>- Documents"]
        BackupDB["💾 Backup Database<br/>- Daily Backups<br/>- Disaster Recovery"]
    end

    subgraph ExternalServices["EXTERNAL SERVICES"]
        EmailService["📮 Email Provider<br/>SendGrid / Mailgun"]
        SMSService["📱 SMS Provider<br/>Twilio"]
        PaymentGateway["💰 Payment Gateway<br/>CIB / Baridimob<br/>Cash on Delivery"]
        LoggingService["📋 Logging & Monitoring<br/>ELK Stack<br/>Prometheus"]
    end

    subgraph QueueSystem["MESSAGE QUEUE"]
        MessageQueue["📬 Message Queue<br/>RabbitMQ / Kafka<br/>- Async Processing<br/>- Event Handling"]
    end

    %% Client to Gateway
    MobileApp -->|HTTPS/REST API| Gateway
    AdminWeb -->|HTTPS/REST API| Gateway
    MobileApp -.->|Static Assets| CDNService
    AdminWeb -.->|Static Assets| CDNService

    %% Gateway to Auth
    Gateway --> Auth
    Gateway --> Encryption

    %% Gateway to Services
    Gateway --> ProductService
    Gateway --> InventoryService
    Gateway --> OrderService
    Gateway --> UserService
    Gateway --> CartService
    Gateway --> NotificationService
    Gateway --> PaymentService
    Gateway --> SearchService
    Gateway --> AnalyticsService

    %% Services to Databases
    ProductService --> MainDB
    ProductService --> CacheDB
    ProductService --> SearchDB
    ProductService --> FileStorage

    InventoryService --> MainDB
    InventoryService --> CacheDB

    OrderService --> MainDB
    OrderService --> CacheDB

    UserService --> MainDB
    UserService --> CacheDB

    CartService --> CacheDB

    SearchService --> SearchDB

    AnalyticsService --> MainDB

    %% Services to Queue
    OrderService --> MessageQueue
    NotificationService --> MessageQueue
    InventoryService --> MessageQueue

    %% Services to External
    NotificationService --> EmailService
    NotificationService --> SMSService
    PaymentService --> PaymentGateway

    %% Backup
    MainDB -.->|Scheduled Backups| BackupDB

    %% Monitoring
    Gateway --> LoggingService
    ProductService --> LoggingService
    InventoryService --> LoggingService
    OrderService --> LoggingService

    style ClientLayer fill:#e1f5ff
    style APIGateway fill:#fff4e1
    style AuthLayer fill:#ffe1e1
    style BackendServices fill:#e1ffe1
    style DataLayer fill:#f0e1ff
    style ExternalServices fill:#ffe1f5
    style QueueSystem fill:#fffae1
```
