---
title: bluetape4k 소개
description: Kotlin/JVM 백엔드 개발을 위한 공유 라이브러리 컬렉션
sidebar:
  order: 1
---

# bluetape4k

[bluetape4k](https://github.com/bluetape4k/bluetape4k-projects)는 Kotlin/JVM 백엔드 개발에서 반복되는 패턴을 추상화하고,
Kotlin 이디엄을 최대한 활용하는 공유 라이브러리 컬렉션입니다.

## 핵심 목표

- **Kotlin-first**: Extension function, DSL, sealed class 등 Kotlin 이디엄 최대 활용
- **Coroutines 네이티브**: 모든 비동기 작업을 Kotlin Coroutines 기반으로 구현
- **Zero-copy 성능**: LZ4/Zstd 압축, Kryo/Fory 직렬화로 높은 처리량 달성
- **테스트 가능성**: JUnit 5 + MockK + Testcontainers 기반 테스트 인프라

## 주요 모듈

| 카테고리 | 모듈 | 설명 |
|---------|------|------|
| Core | `bluetape4k-core` | 기본 유틸리티, 압축 |
| Core | `bluetape4k-coroutines` | Coroutines 확장 |
| Data | `bluetape4k-exposed-*` | Exposed ORM 확장 |
| Infra | `bluetape4k-lettuce` | Lettuce Redis 클라이언트 |
| Infra | `bluetape4k-redisson` | Redisson 클라이언트 |
| Utils | `bluetape4k-batch` | 코루틴 배치 프레임워크 |
| Utils | `bluetape4k-workflow` | DSL 기반 워크플로우 엔진 |

## 시작하기

```kotlin
// Gradle 의존성
implementation("io.github.bluetape4k:bluetape4k-core:1.5.0-SNAPSHOT")
implementation("io.github.bluetape4k:bluetape4k-coroutines:1.5.0-SNAPSHOT")
```

## GitHub

- **Repository**: https://github.com/bluetape4k/bluetape4k-projects
- **Issues**: https://github.com/bluetape4k/bluetape4k-projects/issues
