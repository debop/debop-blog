---
title: 모듈 목록
description: bluetape4k 전체 모듈 목록과 설명
sidebar:
  order: 2
---

# bluetape4k 모듈 목록

## Core

| 모듈 | 설명 |
|------|------|
| `bluetape4k-core` | 기본 유틸리티 (assertions, compression) |
| `bluetape4k-coroutines` | Coroutines 유틸리티 (DeferredValue, Flow 확장) |
| `bluetape4k-logging` | KLogging 기반 로깅 유틸리티 |

## Data / Exposed ORM

| 모듈 | 설명 |
|------|------|
| `bluetape4k-exposed-core` | Column 타입 확장, Auditable, UserContext |
| `bluetape4k-exposed-dao` | DAO entities, AuditableEntity |
| `bluetape4k-exposed-jdbc` | ExposedRepository, VirtualThreadTransaction |
| `bluetape4k-exposed-r2dbc` | Reactive R2DBC Repository |
| `bluetape4k-exposed-cache` | 공통 캐시 인터페이스 |
| `bluetape4k-exposed-jdbc-caffeine` | JDBC + Caffeine 로컬 캐시 |
| `bluetape4k-exposed-r2dbc-caffeine` | R2DBC + Caffeine AsyncCache |
| `bluetape4k-exposed-jdbc-lettuce` | JDBC + Lettuce Redis 캐시 |
| `bluetape4k-exposed-r2dbc-lettuce` | R2DBC + Lettuce Redis 캐시 |
| `bluetape4k-exposed-postgresql` | PostGIS, pgvector, TSTZRANGE |
| `bluetape4k-exposed-duckdb` | DuckDB 방언 지원 |

## Infrastructure

| 모듈 | 설명 |
|------|------|
| `bluetape4k-lettuce` | Lettuce Redis 클라이언트, 분산 primitives |
| `bluetape4k-redisson` | Redisson 클라이언트, NearCache |
| `bluetape4k-kafka` | Kafka 클라이언트 |
| `bluetape4k-resilience4j` | Resilience4j + Coroutines |
| `bluetape4k-cache-*` | NearCache 추상화 (Hazelcast/Redisson/Lettuce) |

## Utilities

| 모듈 | 설명 |
|------|------|
| `bluetape4k-batch` | 코루틴 네이티브 배치 프레임워크 |
| `bluetape4k-workflow` | DSL Workflow 엔진 (Sequential/Parallel/Conditional) |
| `bluetape4k-states` | Kotlin DSL FSM (유한 상태 머신) |
| `bluetape4k-idgenerators` | KSUID, Snowflake, ULID, UUID |

## Spring Boot 통합

| 모듈 | 설명 |
|------|------|
| `bluetape4k-spring-boot3-*` | Spring Boot 3.x 통합 |
| `bluetape4k-spring-boot4-*` | Spring Boot 4.x 통합 |
| `bluetape4k-spring-boot3-batch-exposed` | Spring Batch + Exposed 통합 |
