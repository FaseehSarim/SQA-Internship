# Assignment 04 - API Testing

Functional API testing with Postman and basic load testing with Apache JMeter, using [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

## Contents

- Postman collection (JSON): 7 requests in GET, POST, PUT and DELETE folders
- Postman environment (JSON): defines `baseUrl`
- JMeter test plan (`.jmx`)
- Screenshots of the test results

## How to run the Postman tests

1. In Postman, click **Import** and select the collection and environment files.
2. Select `JSONPlaceholder env` from the environment dropdown.
3. Right-click the collection, choose **Run**, then start the run.

## How to run the JMeter test

1. Open the `.jmx` file in Apache JMeter (tested with 5.6.3).
2. Click **Start**.
3. View the results in **View Results Tree** and **Summary Report**.

Configuration: 10 threads, 5 second ramp-up, 5 loops, `GET /posts/1`.

## Results

**Postman:** 21 of 21 tests passed (status code, response time, structure and values).

**JMeter:**

| Metric | Value |
|---|---|
| Samples | 50 |
| Average response time | 52 ms |
| Min / Max | 28 ms / 507 ms |
| Standard deviation | 70.41 ms |
| Throughput | 10.8 requests/sec |
| Error rate | 0.00% |

The maximum is well above the average, which shows at least one slow outlier. Throughput reflects this load configuration and is not the maximum capacity of the API.

## Note on JSONPlaceholder

POST, PUT and DELETE are simulated. The API returns a success response but does not save any change, so `GET /posts/101` still returns 404 after creating a post.
