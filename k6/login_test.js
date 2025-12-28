import http from "k6/http";
import { check } from "k6";
import { SharedArray } from "k6/data";

const BASE_URL = __ENV.BASE_URL || "https://fakestoreapi.com";
const DATA_FILE = __ENV.DATA_FILE || "data/users.csv";

const users = new SharedArray("users", () => {
  const rows = open(DATA_FILE).trim().split("\n");
  return rows.slice(1).map((line) => {
    const [username, password] = line.split(",");
    return { username, password };
  });
});

export const options = {
  scenarios: {
    login_tps_20: {
      executor: "constant-arrival-rate",
      rate: 20,
      timeUnit: "1s",
      duration: "1m",
      preAllocatedVUs: 50,
      maxVUs: 200,
    },
  },
  thresholds: {
    http_req_duration: ["p(95)<1500"],
    http_req_failed: ["rate<0.03"],
  },
};

export default function () {
  const index = (__VU + __ITER) % users.length;
  const payload = JSON.stringify(users[index]);
  const headers = { "Content-Type": "application/json" };

  const res = http.post(`${BASE_URL}/auth/login`, payload, { headers });
  check(res, {
    "status is 200 or 201": (r) => r.status === 200 || r.status === 201,
    "token returned": (r) => Boolean(r.json("token")),
  });
}
