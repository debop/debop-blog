---
title: bluetape4k - Kotlin 백엔드 라이브러리 컬렉션 소개
date: 2026-04-10
authors:
  - debop
tags:
  - kotlin
  - bluetape4k
  - jvm
  - backend
excerpt: >
  5년간 Kotlin/JVM 백엔드 개발을 하면서 반복적으로 사용하는 패턴들을 라이브러리로 정리한
  bluetape4k를 소개합니다.
---

# bluetape4k 소개

JVM 백엔드 개발을 하다 보면 프로젝트마다 비슷한 코드를 반복 작성하는 경우가 많습니다.
Redis 클라이언트 설정, Exposed ORM Repository 패턴, Coroutines 래핑 등이 대표적입니다.

**bluetape4k**는 이런 반복 패턴을 Kotlin 이디엄으로 정리한 공유 라이브러리입니다.

## 핵심 특징

### 1. Coroutines 네이티브

모든 비동기 API는 `suspend` 함수 또는 `Flow`로 제공됩니다.

```kotlin
// Lettuce Redis - suspend 함수로 바로 사용
val value = redisClient.suspendGet("key")

// Flow 기반 스트리밍
redisClient.scanAsFlow("pattern:*")
    .filter { it.contains("active") }
    .collect { key -> process(key) }
```

### 2. Exposed ORM 확장

JetBrains Exposed에 Repository 패턴과 감사 추적을 추가했습니다.

```kotlin
object ArticleTable : AuditableLongIdTable("articles") {
    val title = varchar("title", 255)
    val content = text("content")
}

class ArticleRepository : LongAuditableJdbcRepository<Article, ArticleTable>() {
    override val table = ArticleTable
}

// 사용 시 - createdBy/updatedBy 자동 설정
UserContext.withUser("alice") {
    repo.save(Article(title = "Hello bluetape4k"))
}
```

### 3. NearCache 추상화

Caffeine(로컬) + Redis(분산) 2단계 캐시를 통일된 인터페이스로 제공합니다.

```kotlin
val cache = lettuceNearCacheOf<MyEntity>(redisClient, codec, config)
val resilient = cache.withResilience { retryMaxAttempts = 3 }

// suspend 버전도 지원
val value = resilient.suspendGet("key") ?: fetchFromDB().also {
    resilient.suspendPut("key", it)
}
```

## 앞으로 다룰 주제

이 블로그에서는 bluetape4k 각 모듈을 심층적으로 소개하고,
실제 사용 사례와 벤치마크 결과를 공유할 예정입니다.

- Exposed ORM + VirtualThread 배치 처리 성능 비교
- Lettuce NearCache 구현 방법
- Kotlin Coroutines + Flow 실전 패턴
- Spring Batch 6.x + Exposed 통합

---

GitHub: https://github.com/bluetape4k/bluetape4k-projects
