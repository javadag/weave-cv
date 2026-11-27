# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.11.0](https://github.com/JavadAg/weave-cv/compare/v2.10.1...v2.11.0) (2026-11-27)


### ✨ Features

* redesign dashboard, add ATS check and JSON Resume support, and harden security ([ca3353a](https://github.com/JavadAg/weave-cv/commit/ca3353a0c2f5865914ee65c79d7f1f72a6f15d1c))

### [2.10.1](https://github.com/javadag/weave-cv/compare/v2.10.0...v2.10.1) (2026-09-07)


### 🐛 Bug Fixes

* **pdf:** fix font embedding, section spacing, and heading/icon alignment in PDF export ([91ee043](https://github.com/javadag/weave-cv/commit/91ee043092bb31930896eda0d88ee30d2106186c))

## [2.10.0](https://github.com/javadag/weave-cv/compare/v2.9.0...v2.10.0) (2026-09-01)


### ✨ Features

* **font-picker:** add popular fonts section and scroll to selected font ([a560283](https://github.com/javadag/weave-cv/commit/a560283f354ad9ce45944e2c324eebe423ccf47d))

## [2.9.0](https://github.com/javadag/weave-cv/compare/v2.8.1...v2.9.0) (2026-08-29)


### 📝 Documentation

* add AI resume improve design spec ([37cddde](https://github.com/javadag/weave-cv/commit/37cddde4835f3d14da2b29711f390f59acfcf5c5))
* add AI resume improve implementation plan ([d5c03d1](https://github.com/javadag/weave-cv/commit/d5c03d170c7a2927936c7347ca66f99aef4e0d5c))


### ✨ Features

* **ai:** add direct support for Anthropic Messages API ([9985100](https://github.com/javadag/weave-cv/commit/99851008b199a5d5824f6f70d4a98688bac902f0))
* **ai:** add provider registry + type unions ([86e6864](https://github.com/javadag/weave-cv/commit/86e6864055f3e221181a69f7bb073ceab7ac648c))
* **ai:** add tolerant JSON extraction + body cap helpers ([ce787a9](https://github.com/javadag/weave-cv/commit/ce787a900324c8145d5ddd4956ca1e63838f9573))
* **ai:** client orchestrator for analyze/refine/apply ([a969339](https://github.com/javadag/weave-cv/commit/a9693390f0a57f7f4073b295edc4bbe5020fbbcb))
* **ai:** client provider registry + localStorage key store ([ece3e92](https://github.com/javadag/weave-cv/commit/ece3e92d6eb8b545fac553ce198bcf9d9781b299))
* **ai:** custom model name, test connection ([5351d75](https://github.com/javadag/weave-cv/commit/5351d757258d297d20ed0f833f3f0869f5f17c3c))
* **ai:** honesty block + improve prompt builder ([3e1ce48](https://github.com/javadag/weave-cv/commit/3e1ce484e79c2187c0468f26ac9be3ef4494a8c6))
* **ai:** improve-request validation, sanitize, provider error mapping ([db9f8d6](https://github.com/javadag/weave-cv/commit/db9f8d6de1994ccfaf1e0297ce2e945ff143aa19))
* **ai:** improve-resume modal + header entry point ([9c4851d](https://github.com/javadag/weave-cv/commit/9c4851d0e093e94b781ee679483bd03d2c69e931))
* **ai:** presentational improvements widgets ([42b348b](https://github.com/javadag/weave-cv/commit/42b348b510bbd673aa1b22550b2813ef09bc0c59))
* **ai:** provider key settings in dashboard ([e009bd6](https://github.com/javadag/weave-cv/commit/e009bd6d19722024f1211f7423d9d36eacaabc90))
* **ai:** refine-entry prompts, validation, extraction ([4cf47aa](https://github.com/javadag/weave-cv/commit/4cf47aa6331e765399140f5cf79459f19d610d18))
* **ai:** resume flatten + apply-path helpers ([c1f009d](https://github.com/javadag/weave-cv/commit/c1f009d2f87b58a66ff3787ee1650ab49717d32e))
* **ai:** stateless improve + refine endpoints over BYOK ([56950a0](https://github.com/javadag/weave-cv/commit/56950a08e7201d4bea8a16c7efd737ab5d7fc82c))
* **i18n:** improvement UI strings (en, fa) ([5d9492f](https://github.com/javadag/weave-cv/commit/5d9492ffc4a67748c997bb28535f7078a6ff026e))


### 🐛 Bug Fixes

* **ai:** allow dynamic section types and sanitize suggestions without hardcoded whitelist ([0de1696](https://github.com/javadag/weave-cv/commit/0de169677767d5b441784c86c6508a30ecaedd8b))
* font casing on headings and update editor responsive UI layout ([67b051f](https://github.com/javadag/weave-cv/commit/67b051f9d3469e382bb94a59693fd15366692721))

### [2.8.1](https://github.com/JavadAg/weave-cv/compare/v2.8.0...v2.8.1) (2026-08-08)


### 🐛 Bug Fixes

* responsive ([bddbcb3](https://github.com/JavadAg/weave-cv/commit/bddbcb397d0d9f96ba0437794558ec1757eeaab1))
* track supabase migrations and config for contributor onboarding ([b486f81](https://github.com/JavadAg/weave-cv/commit/b486f81c1bb0939c9221a026c5cf3aaaf1282ee8))

## [2.8.0](https://github.com/JavadAg/weave-cv/compare/v2.7.2...v2.8.0) (2026-08-02)


### 🐛 Bug Fixes

* add NODE_OPTIONS --max-old-space-size=4096 to CI workflow ([1b151b6](https://github.com/JavadAg/weave-cv/commit/1b151b64c827b509f9d26fdf3160ecd3e45ec5ca))
* debounce autosave and flush on navigation to prevent data loss ([2201bf6](https://github.com/JavadAg/weave-cv/commit/2201bf6a17e989391dbdb0969cf52bd4cac40d22))
* lint ([36efa35](https://github.com/JavadAg/weave-cv/commit/36efa3533851e82a7925fc6d211fd723cc2e0e81))


### ✨ Features

* add dir on form editor ([42484b9](https://github.com/JavadAg/weave-cv/commit/42484b9b4cc87c7c196ac756cf13d8a8e6b11426))

### [2.7.2](https://github.com/JavadAg/weave-cv/compare/v2.7.1...v2.7.2) (2026-07-31)


### 📝 Documentation

* add CONTRIBUTING.md with development guidelines ([d003702](https://github.com/JavadAg/weave-cv/commit/d003702f446bc8a7cecfc2bdb17ce1cee9879290))
* add Contributor Covenant Code of Conduct ([e64aeab](https://github.com/JavadAg/weave-cv/commit/e64aeab017f6d0603cc85e12ed4c26379b5efb0d))
* add MIT license with Commons Clause ([64a8090](https://github.com/JavadAg/weave-cv/commit/64a809038d23f5c1395d0968341b335fde806f7e))
* add professional README.md ([9bbd2c5](https://github.com/JavadAg/weave-cv/commit/9bbd2c59d133b03ba09112a5a083034417fc82fd))
* add SECURITY.md with vulnerability disclosure policy ([86ba988](https://github.com/JavadAg/weave-cv/commit/86ba988fa5aff1bba55d8176120dba8dd36813c2))


### 🐛 Bug Fixes

* correct default branch name and remove redundant gitignore entry ([7fe1a6f](https://github.com/JavadAg/weave-cv/commit/7fe1a6f0d35e85f938b62eed7eff4b268ecc1d3e))


### ♻️ Code Refactoring

* remove AI job matching references (keep resume parser) ([b50e9e9](https://github.com/JavadAg/weave-cv/commit/b50e9e92f0e2e6870c1ef3649cbfc755ca82271e))
* remove job matching from site description ([428a2ea](https://github.com/JavadAg/weave-cv/commit/428a2eaa5bf65d8af2ba05f93d40532a1b9aea02))

### [2.7.1](https://github.com/JavadAg/weave-cv/compare/v2.7.0...v2.7.1) (2026-07-31)


### 🐛 Bug Fixes

* layout height ([556e58a](https://github.com/JavadAg/weave-cv/commit/556e58ac3c43f694f9f578c3c6a2082dc5ae47b3))

## [2.7.0](https://github.com/JavadAg/weave-cv/compare/v2.6.2...v2.7.0) (2026-07-31)


### 📝 Documentation

* add config input types design spec ([192ef92](https://github.com/JavadAg/weave-cv/commit/192ef92554eb15de11a5ec12f529d30cea493ca1))


### ✨ Features

* add collapse all and order access ([006db25](https://github.com/JavadAg/weave-cv/commit/006db2534ab4aaa42b79c1171c8d47e038647526))
* add custom icons and convert select inputs to ButtonGroupInput ([0d744b3](https://github.com/JavadAg/weave-cv/commit/0d744b39afd255b29829c406f027d51ac5021924))
* add custom UI components for config inputs ([5ac42b5](https://github.com/JavadAg/weave-cv/commit/5ac42b5c7486d548b5ebbbd1dc059ce2dd26c07a))
* add keyboard shortcuts ([43f0367](https://github.com/JavadAg/weave-cv/commit/43f036715d53b06818bd63a87393551c207834cb))
* add share resume ([e1684f3](https://github.com/JavadAg/weave-cv/commit/e1684f32028287bdb4c9be65a53781d4903134ed))
* extract HeroPreview and add landing loader ([97fb5bd](https://github.com/JavadAg/weave-cv/commit/97fb5bdeeb589787f052bff7b174fdc9638de565))


### 🐛 Bug Fixes

* adding new sections after delete ([f113c97](https://github.com/JavadAg/weave-cv/commit/f113c97434a38fe999699ecfa1dafa5f4117fd2a))
* disable photo options on no photo ([9cbe72f](https://github.com/JavadAg/weave-cv/commit/9cbe72f75c157216c229f960727f1cfbcbb56232))


### ♻️ Code Refactoring

* extract composables, split helpers, and consolidate server API ([661b5da](https://github.com/JavadAg/weave-cv/commit/661b5dac8a8a50ef74b50db8b649b87a1b047d80))
* improve responsive and ux ([bb6bfcd](https://github.com/JavadAg/weave-cv/commit/bb6bfcd2768f7bb3506593704afa2b6b908d05af))
* maximum font limits ([6b2ea87](https://github.com/JavadAg/weave-cv/commit/6b2ea874ecbbb6432bd2c4f108d793d8a0a09fc6))
* move add section button ([80ec483](https://github.com/JavadAg/weave-cv/commit/80ec48334df4d8f863bc446ab53283e3e2a5b367))
* redesign hero with full-height layout and config sidebar ([527c5e8](https://github.com/JavadAg/weave-cv/commit/527c5e8411b07b9d52d9e9f3f690162a4227e833))
* remove unused navigate-away ([71bf9e4](https://github.com/JavadAg/weave-cv/commit/71bf9e40ddb38507016f126225f30b111b96b960))
* simplify pagination and block generation with discriminated unions ([8e35ebe](https://github.com/JavadAg/weave-cv/commit/8e35ebebdaca7507c34ab36f6fc3f853cd3be38a))

### [2.6.2](https://github.com/JavadAg/weave-cv/compare/v2.6.1...v2.6.2) (2026-07-24)


### ♻️ Code Refactoring

* merged exports ([d0ca609](https://github.com/JavadAg/weave-cv/commit/d0ca609e65f584c64879041bee3ef1dcf96921c9))


### 🐛 Bug Fixes

* configs dir ([e74a723](https://github.com/JavadAg/weave-cv/commit/e74a7237d6ea5b98833c90cfef6e007046ed9c73))
* page rerendering ([76b9836](https://github.com/JavadAg/weave-cv/commit/76b9836dab2ce6706416d5372eeb143ea0f7a2e8))

### [2.6.1](https://github.com/JavadAg/weave-cv/compare/v2.6.0...v2.6.1) (2026-07-23)


### ♻️ Code Refactoring

* disable ai matcher for now ([d6753a3](https://github.com/JavadAg/weave-cv/commit/d6753a37da41fb47fdbf9e7bdba29b27ccbb47bc))
* use motion for animation ([5281372](https://github.com/JavadAg/weave-cv/commit/5281372f4155222a106a3d565a2c11ee79a3fc38))

## [2.6.0](https://github.com/JavadAg/weave-cv/compare/v2.5.13...v2.6.0) (2026-07-15)


### ✨ Features

* remove resume limit, add SEO improvements, and try-before-sign-up demo ([5017b28](https://github.com/JavadAg/weave-cv/commit/5017b2852713435317ea9d386d9d1b6519dcfdb6))

### [2.5.13](https://github.com/JavadAg/weave-cv/compare/v2.5.12...v2.5.13) (2026-07-14)


### ♻️ Code Refactoring

* remove redundant filters ([59f0e5a](https://github.com/JavadAg/weave-cv/commit/59f0e5aae8a877f786c8906ce9b8179a07528e7c))


### 🐛 Bug Fixes

* skills rewrite ([a416a5a](https://github.com/JavadAg/weave-cv/commit/a416a5aed49f779de9f60c36960cf44bea680f8d))

### [2.5.12](https://github.com/JavadAg/weave-cv/compare/v2.5.11...v2.5.12) (2026-07-08)


### ♻️ Code Refactoring

* improve landing load, lazy load editor page ([795aedf](https://github.com/JavadAg/weave-cv/commit/795aedfb83e65407e9e9133ce18edf261d26a65c))

### [2.5.11](https://github.com/JavadAg/weave-cv/compare/v2.5.10...v2.5.11) (2026-07-06)


### 🐛 Bug Fixes

* build error ([8305e2e](https://github.com/JavadAg/weave-cv/commit/8305e2e0c058c88c674be87a586d454bacead403))

### [2.5.10](https://github.com/JavadAg/weave-cv/compare/v2.5.9...v2.5.10) (2026-07-06)


### 🐛 Bug Fixes

* improve landing animation, initial load ([9b017e7](https://github.com/JavadAg/weave-cv/commit/9b017e7ab44f3993d6b351c43fbceab81b709ff6))

### [2.5.9](https://github.com/JavadAg/weave-cv/compare/v2.5.8...v2.5.9) (2026-07-05)


### 🐛 Bug Fixes

* improved ai matcher ([59d7edf](https://github.com/JavadAg/weave-cv/commit/59d7edfb385562c01210b26b0184f4cde538e547))

### [2.5.8](https://github.com/JavadAg/weave-cv/compare/v2.5.7...v2.5.8) (2026-07-05)


### 🐛 Bug Fixes

* color control mobile view ([1c5877e](https://github.com/JavadAg/weave-cv/commit/1c5877e395ad630ed3bf3674794f0cee1c5d949d))

### [2.5.7](https://github.com/JavadAg/weave-cv/compare/v2.5.6...v2.5.7) (2026-07-05)


### 🐛 Bug Fixes

* item overflow, reverse resizing in RTL langs ([bc630e6](https://github.com/JavadAg/weave-cv/commit/bc630e6cc3e56e6880895a494a342e7f6cf88acb))
* switch dir ([274937d](https://github.com/JavadAg/weave-cv/commit/274937d391b764d2628aac57d4a6d6aef5e7a744))

### [2.5.6](https://github.com/JavadAg/weave-cv/compare/v2.5.5...v2.5.6) (2026-07-05)


### 🐛 Bug Fixes

* types, i18n ([26c8517](https://github.com/JavadAg/weave-cv/commit/26c85173fbe41613c71df824f443175393d28e76))

### [2.5.5](https://github.com/JavadAg/weave-cv/compare/v2.5.4...v2.5.5) (2026-07-04)


### 🐛 Bug Fixes

*  module not found ([24b2189](https://github.com/JavadAg/weave-cv/commit/24b21892eb1e99b0664b11065442e3a58a64e301))

### [2.5.4](https://github.com/JavadAg/weave-cv/compare/v2.5.3...v2.5.4) (2026-07-04)

### [2.5.3](https://github.com/JavadAg/weave-cv/compare/v2.5.2...v2.5.3) (2026-07-04)


### 🐛 Bug Fixes

* deepseek as default provider, improve parsing ([a5b997a](https://github.com/JavadAg/weave-cv/commit/a5b997a554a5cc0f48c2e0077b09e8bbb43b4a6b))

### [2.5.2](https://github.com/JavadAg/weave-cv/compare/v2.5.1...v2.5.2) (2026-07-04)


### 🐛 Bug Fixes

* delete account ([ee17755](https://github.com/JavadAg/weave-cv/commit/ee177551a5fc2e5532249bef476c0b9c30751ac0))

### [2.5.1](https://github.com/JavadAg/weave-cv/compare/v2.5.0...v2.5.1) (2026-07-04)


### 🐛 Bug Fixes

* sidebar toggle, user id missing ([c96b269](https://github.com/JavadAg/weave-cv/commit/c96b269f9363acd3c68b313abf9d49bf85ad3bab))
* signup confirm error handling ([a782cb9](https://github.com/JavadAg/weave-cv/commit/a782cb97db540bd1e19cb440bec353c0a61238b1))

## [2.5.0](https://github.com/javadag/weave-cv/compare/v2.4.5...v2.5.0) (2026-07-01)


### 🐛 Bug Fixes

* content editor text dir ([8da8b3a](https://github.com/javadag/weave-cv/commit/8da8b3a1ba2fe92aa3d101a5b633f98ffa0dbb7f))
* personal space calculation ([4a0beea](https://github.com/javadag/weave-cv/commit/4a0beea7d0a47cebf53f4e9b9711a15ea27c56ca))


### ✨ Features

* add ai resume matching ([f9b920c](https://github.com/javadag/weave-cv/commit/f9b920c0b332ffbeb12bc884cec02c3091845bfa))

### [2.4.5](https://github.com/javadag/weave-cv/compare/v2.4.4...v2.4.5) (2026-06-20)


### 🐛 Bug Fixes

* fonts ([1fe91e0](https://github.com/javadag/weave-cv/commit/1fe91e0e36910dceea512d7e93d6a4b314a25655))

### [2.4.4](https://github.com/javadag/weave-cv/compare/v2.4.3...v2.4.4) (2026-06-20)


### 🐛 Bug Fixes

* fa font ([e3dd7a1](https://github.com/javadag/weave-cv/commit/e3dd7a18ddd05cd7a3da18dc652b5a5eb93544cb))

### [2.4.3](https://github.com/JavadAg/weave-cv/compare/v2.4.2...v2.4.3) (2026-06-07)


### 🐛 Bug Fixes

* hide section items ([f8cf98f](https://github.com/JavadAg/weave-cv/commit/f8cf98f86ed4aac765a8ab1c5dbd87213e6bbdb8))

### [2.4.2](https://github.com/JavadAg/weave-cv/compare/v2.4.1...v2.4.2) (2026-05-20)


### 🐛 Bug Fixes

* section labels ([de8e7ed](https://github.com/JavadAg/weave-cv/commit/de8e7ed128b0afe8d58b7ac59c2294c04bb1a5e3))

### [2.4.1](https://github.com/JavadAg/weave-cv/compare/v2.4.0...v2.4.1) (2026-05-20)


### 🐛 Bug Fixes

* supabase auth ([2bc0373](https://github.com/JavadAg/weave-cv/commit/2bc037349025cdffd3a7050681a51c3ec60e4c5f))

## [2.4.0](https://github.com/JavadAg/weave-cv/compare/v2.3.2...v2.4.0) (2026-05-15)


### ✨ Features

* add send bug/feedback ([ebd9abc](https://github.com/JavadAg/weave-cv/commit/ebd9abcd9e448fc7d4b9d904bb9ce7516a725d44))

### [2.3.2](https://github.com/JavadAg/weave-cv/compare/v2.3.1...v2.3.2) (2026-05-09)


### 🐛 Bug Fixes

* modal responsivse ([f5b5391](https://github.com/JavadAg/weave-cv/commit/f5b53919dd73b3f03ee6aa7ecc4f430232fd3b30))

### [2.3.1](https://github.com/JavadAg/weave-cv/compare/v2.3.0...v2.3.1) (2026-05-09)


### 🐛 Bug Fixes

* template modal ([8d83843](https://github.com/JavadAg/weave-cv/commit/8d83843317ae679d2377f615cf822070bdd36228))

## [2.3.0](https://github.com/JavadAg/weave-cv/compare/v2.2.2...v2.3.0) (2026-05-09)


### ✨ Features

* handling dates for languages ([ff1c458](https://github.com/JavadAg/weave-cv/commit/ff1c45893c9b5f4acb7bd250498c37b5182d1da4))


### 🐛 Bug Fixes

* load icons locally ([f55b818](https://github.com/JavadAg/weave-cv/commit/f55b818eb351c2a7e84d220c16f0dd044711e977))
* style ([108cb6a](https://github.com/JavadAg/weave-cv/commit/108cb6ab0d9e548ee7e4b74bf72079e462ed8a28))

### [2.2.2](https://github.com/JavadAg/weave-cv/compare/v2.2.1...v2.2.2) (2026-05-08)


### 🐛 Bug Fixes

* add more translation ([f7de99b](https://github.com/JavadAg/weave-cv/commit/f7de99bcb7b8b79ab40b0dafa7d7d43bf89c6da4))
* disable undo shortcuts ([2ef264b](https://github.com/JavadAg/weave-cv/commit/2ef264b85ea5d2347a50c2e1303b8b9603f13040))
* signup confirm ([fafeb1f](https://github.com/JavadAg/weave-cv/commit/fafeb1f5dad197e83a0f0b0f4218857e59985d26))
* signup resend email ([5c46395](https://github.com/JavadAg/weave-cv/commit/5c46395ee8f144c0169bb2b47f0e844b1f6e5533))
* update responsive ([38174b8](https://github.com/JavadAg/weave-cv/commit/38174b8cc67ff94b4944866998340823e6264960))

### [2.2.1](https://github.com/JavadAg/weave-cv/compare/v2.2.0...v2.2.1) (2026-05-07)


### 🐛 Bug Fixes

* add missing controls for sub role ([f200427](https://github.com/JavadAg/weave-cv/commit/f2004279b816bfc0901c0f42a4a4aa6035737e5d))

## [2.2.0](https://github.com/JavadAg/weave-cv/compare/v2.1.0...v2.2.0) (2026-05-06)


### 🐛 Bug Fixes

* adjust decoration offset, export icon size ([54f5453](https://github.com/JavadAg/weave-cv/commit/54f54535ae5520ec414ec2c753561f86f898c1ad))


### ✨ Features

* add custom section ([07e465d](https://github.com/JavadAg/weave-cv/commit/07e465de562d867ccd1595d0d61d97ed7e3354bf))
* add more details item ([4225198](https://github.com/JavadAg/weave-cv/commit/42251984c79fbcb33dc50a7d4386b295057d2682))
* add sub roles for experience ([7eadee6](https://github.com/JavadAg/weave-cv/commit/7eadee632955e4417cd1e0ad3df53cc9efc47527))
* add undo/redo ([fc2ad43](https://github.com/JavadAg/weave-cv/commit/fc2ad434c56d6fc7555bc17575b51dae675400f4))
* bring back JSON export ([6b2e0c3](https://github.com/JavadAg/weave-cv/commit/6b2e0c324c7ed565300f1a4f54f91b6b18417f80))

## [2.1.0](https://github.com/JavadAg/weave-cv/compare/v2.0.2...v2.1.0) (2026-05-06)


### ♻️ Code Refactoring

* improved html parsing ([cb71a63](https://github.com/JavadAg/weave-cv/commit/cb71a63edf72de178e364002fe0ca08e069d638b))
* improved resume card, increased resumes to 4 ([215f13b](https://github.com/JavadAg/weave-cv/commit/215f13b14435b795ee0d33184d0532bc2c9dccc2))
* integrate controls with contents ([24c56e7](https://github.com/JavadAg/weave-cv/commit/24c56e7f1ef3aa8176c98e43971167b4828acc05))


### ✨ Features

* add link position config for advanced sections ([63bbfb3](https://github.com/JavadAg/weave-cv/commit/63bbfb314a8f183adf62c12bac954626c80bb787))
* add missing title control ([2490b54](https://github.com/JavadAg/weave-cv/commit/2490b545b06b799fce41b139062490a669852490))
* add rate limit for ai parse and pdf generation ([9e1eb93](https://github.com/JavadAg/weave-cv/commit/9e1eb936eeda6ba0a9c37d260d9ea14ac10e027b))
* added new templates ([1cd9aa4](https://github.com/JavadAg/weave-cv/commit/1cd9aa4fca4e5ecada3a27fa207ff5c475ae815b))
* **resume:** google font support ([4cfebb9](https://github.com/JavadAg/weave-cv/commit/4cfebb93332ecfcc4352bee1e98fca78722a9f07))


### 🐛 Bug Fixes

* adjust spacing, add missing key ([9511b82](https://github.com/JavadAg/weave-cv/commit/9511b82c08082061f789df6f942703e55e936b2d))
* bg color bleed in resume ([f4fcef2](https://github.com/JavadAg/weave-cv/commit/f4fcef25832a0915815b0a86ace783f4ff723953))
* border control wrapping ([301e95a](https://github.com/JavadAg/weave-cv/commit/301e95a086a64d3b0e18ffb0047ba859cee07bb9))
* **editor:** summary item visibility, details item link ([ce878fc](https://github.com/JavadAg/weave-cv/commit/ce878fcbb1d11a4854552e06aa3338c6d3cb71cf))
* links in content ([057cbdf](https://github.com/JavadAg/weave-cv/commit/057cbdf1408d52a4ccfc9cbd168a4b0fd8fad8dd))
* loading visibility ([6e3dd41](https://github.com/JavadAg/weave-cv/commit/6e3dd41f20845d0709ab847204b79654774edea9))
* personal data position ([f727752](https://github.com/JavadAg/weave-cv/commit/f72775225f5b114a07119dd9d66951278c520fc6))
* resume image, adjust template section images ([289a677](https://github.com/JavadAg/weave-cv/commit/289a67744b8654a84bc2aa35cae6aaf844a8b649))
* sidebar button position ([50956ea](https://github.com/JavadAg/weave-cv/commit/50956ea889d3078f9736cf035c18b731ffc7b87e))
* template images ([59236b1](https://github.com/JavadAg/weave-cv/commit/59236b1a45772e3d2f8a11cacd9a69f8c4bd0035))
* types ([0ded449](https://github.com/JavadAg/weave-cv/commit/0ded44933a72615e2576c78f7206e183ecfa14ea))
* use nuxt img component ([b3947dc](https://github.com/JavadAg/weave-cv/commit/b3947dcaa86d86837fedcaf57343e8687ceab9e4))

### [2.0.2](https://github.com/JavadAg/weave-cv/compare/v2.0.1...v2.0.2) (2026-05-04)


### 🐛 Bug Fixes

* update Vercel deployment config ([dec155a](https://github.com/JavadAg/weave-cv/commit/dec155a7b929ac0a3ccb40d59bc9eb10b2a8ac02))

### [2.0.1](https://github.com/JavadAg/weave-cv/compare/v2.0.0...v2.0.1) (2026-05-04)


### 🐛 Bug Fixes

* date/location wrapping ([4f71666](https://github.com/JavadAg/weave-cv/commit/4f716664582a0d864be40c290e69b0926830167b))
* **landing:** motion flash ([fde80ae](https://github.com/JavadAg/weave-cv/commit/fde80ae252e67469adfc75742f5288d9d6ea67d8))

## 2.0.0 (2026-05-04)


### ♻️ Code Refactoring

* adjust marker size calculations and improve CSS properties in ListItem component ([3435e4f](https://github.com/JavadAg/weave-cv/commit/3435e4faa2f593da033fe3aefff8f0e8ffd69697))
* adjust template modal size ([c5b4503](https://github.com/JavadAg/weave-cv/commit/c5b4503736f5a11dc555bbe3db5dd28499300fee))
* auto wrap date/location ([e1c18b7](https://github.com/JavadAg/weave-cv/commit/e1c18b7b93fe5d07716fcd5af7a3f23154cf7f37))
* changes to dummy data and sections single item ([1ae4db5](https://github.com/JavadAg/weave-cv/commit/1ae4db580cc2e4e2389cb3b5c914bdc051e9a65f))
* conditionally render Visibility and Delete components based on section type ([49090ed](https://github.com/JavadAg/weave-cv/commit/49090ed7fa9cdb614089d6e0e041a91800e5a9ea))
* **dashboard:** add sidebar and settings, import resume ([749b2e3](https://github.com/JavadAg/weave-cv/commit/749b2e35bab1e778d79e2807c8f4906eefa4d53c))
* enhance layout and spacing calculations in various components ([17a65ba](https://github.com/JavadAg/weave-cv/commit/17a65bab67cc8ff10e372c65085d974db28656df))
* enhance resume component structure, add new download functionality, and update dependencies ([f2f46b2](https://github.com/JavadAg/weave-cv/commit/f2f46b292287a73972f147d6928500e5a3bcef37))
* improve content rendering structure ([c444beb](https://github.com/JavadAg/weave-cv/commit/c444beb630023798b0d346ee3b70d09eabff4a6a))
* improve link icon and detail wrapper components with enhanced styling and props handling ([f071502](https://github.com/JavadAg/weave-cv/commit/f071502098e90638f3e62204d245779eaad1ea85))
* improve state management in SectionsOrderControl component and resume store for better layout handling ([16dfc9b](https://github.com/JavadAg/weave-cv/commit/16dfc9b353b2d23dfbdb6d0cb3a90b5f47209938))
* improved alignment and add padding ([eb4ab73](https://github.com/JavadAg/weave-cv/commit/eb4ab739adf6c61879557176fc86da0df3648446))
* **landing:** added new pages and design ([d607dc3](https://github.com/JavadAg/weave-cv/commit/d607dc35dbeb6be6d4fbb14bd268b21853e9f074))
* remove console log for title validation in resume update handler ([21ae638](https://github.com/JavadAg/weave-cv/commit/21ae638754d5fdb93d098b941a46b6d7c7ab1737))
* remove letterSpacing from typography settings and related components ([c4a1e16](https://github.com/JavadAg/weave-cv/commit/c4a1e16b4ec311d3f24f3b86e1f27e043ffb6fb9))
* remove nuxt-color-picker dependency and update color picker component with hex validation ([8867269](https://github.com/JavadAg/weave-cv/commit/8867269c7e258361bd49133bdd419eb1693f725f))
* remove unused components ([4f7af3a](https://github.com/JavadAg/weave-cv/commit/4f7af3ae1c4a77946ae103ba89e7e445ce2ee343))
* remove unused generateBlocksSingleColumn function ([ae49333](https://github.com/JavadAg/weave-cv/commit/ae49333b55257f754c5c8ff41e3ec3f185e59a6e))
* rename variables and functions for clarity in content processing and rendering ([101ac7c](https://github.com/JavadAg/weave-cv/commit/101ac7c66ae75e1dc634d079f398b2d8f1e5de1d))
* renamed components ([e2ab493](https://github.com/JavadAg/weave-cv/commit/e2ab49339582ff602c19bd3d3a7c71d96606d6f3))
* restructure resume components, introduce new CreateResumeButton and TemplateSelectionModal, and update environment configuration ([4b6b590](https://github.com/JavadAg/weave-cv/commit/4b6b59044d96f3f8c3baf0acfe3063e206539f04))
* resume preview ([3b44b71](https://github.com/JavadAg/weave-cv/commit/3b44b7114786dbf9a6b55554f2fe092e9c9f75c6))
* simplfied flow for changes in configs ([261018e](https://github.com/JavadAg/weave-cv/commit/261018ec102a903cc83abaa00805949ac1be4978))
* simplify advanced section element generation and update indent constraint in general configs ([6b5a535](https://github.com/JavadAg/weave-cv/commit/6b5a5358d0c40b62b4f14b457a4f7cf9f50bf747))
* simplify menuItems ([8951c1f](https://github.com/JavadAg/weave-cv/commit/8951c1f592ba2cbf9701b684880c2dfd111484dc))
* single source for config, remove obsolete file ([6301b05](https://github.com/JavadAg/weave-cv/commit/6301b057f6a76daeb5ba7b27f0c2af7c680e72be))
* streamline resume component structure and remove unused files ([6af41f0](https://github.com/JavadAg/weave-cv/commit/6af41f094266f6227401257a197be20318bdf549))
* streamline resume refresh handling in dashboard component ([a3f1860](https://github.com/JavadAg/weave-cv/commit/a3f1860c122ea776339ff9374fd03681b10d29b7))
* update BasicConfigs to conditionally render based on SECTION_CONFIGS_CONFIG ([1f92542](https://github.com/JavadAg/weave-cv/commit/1f92542749ce06e2f52dbcb9c4e97d75abb3c4b2))
* update font handling and configuration in resume components ([3f127a0](https://github.com/JavadAg/weave-cv/commit/3f127a0be33bdcd8ac9106e786c2fb9f8b22fe6d))
* update Google sign-in ([8916602](https://github.com/JavadAg/weave-cv/commit/8916602062b2722e889dfa4bd2b4fcf01b5d9eb5))
* update landing page ([7a64e12](https://github.com/JavadAg/weave-cv/commit/7a64e12a9d734a3646efc640586b03d81741081f))
* update resume component types and streamline section handling ([8d2a244](https://github.com/JavadAg/weave-cv/commit/8d2a2449ecdc2e8fe87b4fb4ebd146397387f898))
* update resume components to use HtmlWithSeparator and improve conditional rendering ([63ac01f](https://github.com/JavadAg/weave-cv/commit/63ac01f76d2ff019313270a66e6629a99c8d5e8e))
* update resume header ([d55607e](https://github.com/JavadAg/weave-cv/commit/d55607e1081e8a62841f6b7b9a8bad78d17d1720))
* update useConfigsStore implementation across components for improved state management ([244b9da](https://github.com/JavadAg/weave-cv/commit/244b9da9b19013ca6564cff4e3c9eb09b42148d7))


### 🐛 Bug Fixes

* 2col rtl issue, date location wrapping ([81bed7d](https://github.com/JavadAg/weave-cv/commit/81bed7d8bd619669983f689daa69775d0c5d856b))
* add missing location to projects, fix name and role font size ([4f61d10](https://github.com/JavadAg/weave-cv/commit/4f61d10aafd68c19e39a03e73d2ff5668970f20c))
* adjust line height for personal details seprator ([e5facb2](https://github.com/JavadAg/weave-cv/commit/e5facb2adb4b3d792ac30e61d52aee9f36b5c85b))
* build error ([a40b61c](https://github.com/JavadAg/weave-cv/commit/a40b61ccceb8c4fc93c114e78d62b79214e26c53))
* changelog dup ([65748c7](https://github.com/JavadAg/weave-cv/commit/65748c76927e856c5d4c4d5827efe5bc76d967d7))
* column colors in title subtitle ([5c19d30](https://github.com/JavadAg/weave-cv/commit/5c19d30011f074ab96e90ee4dddbb60ce4d1d128))
* column size and colors on template switch ([e91f179](https://github.com/JavadAg/weave-cv/commit/e91f179b6801fe9311fc95e10953bd2423edb602))
* date/location wrap calculation ([57a405d](https://github.com/JavadAg/weave-cv/commit/57a405d2fc5e51ca0dca3189849448ce01bb7bed))
* handle potential null values in personal details and improve icon layout ([bfba7f1](https://github.com/JavadAg/weave-cv/commit/bfba7f1f571444845ebda276bbcc0bcd82d2c592))
* **i18n:** add missing translations and fix file formatting ([741077b](https://github.com/JavadAg/weave-cv/commit/741077bfc046f267b16fe70efbad17811812f20a))
* increase maxlength for resume title input from 30 to 50 characters ([15cfb40](https://github.com/JavadAg/weave-cv/commit/15cfb404fdcff4bc7d4b6eaed645ec7d17e55c36))
* logo size ([4fb8398](https://github.com/JavadAg/weave-cv/commit/4fb83983327dad7d911d5cc2708dc4ee82891947))
* order control rtl ([1b3d719](https://github.com/JavadAg/weave-cv/commit/1b3d719b2ece62a2ff35e871deb90f78fc0738d6))
* project link, empty names ([6c7e41e](https://github.com/JavadAg/weave-cv/commit/6c7e41ee9ce91b38ac498bcc8bd1f3f0eda874b7))
* really fixed underline ([36add29](https://github.com/JavadAg/weave-cv/commit/36add29661610104c31e60f7aa0ca83e773f4c45))
* refined elements, added more translation ([e4faecd](https://github.com/JavadAg/weave-cv/commit/e4faecd91cea9caca2766eaaa891b928dba4a8ef))
* remove decoration for non link ([ef50b0d](https://github.com/JavadAg/weave-cv/commit/ef50b0d1c392e591dd446cf12b47407b949e94be))
* remove Export ([4963c31](https://github.com/JavadAg/weave-cv/commit/4963c312076b5e3ffdfa3a5479c5fb00d4f7975f))
* remove unused code ([a117d3e](https://github.com/JavadAg/weave-cv/commit/a117d3e15eb47f369a914f9ec298741f217d573d))
* resume pdf font ([4692329](https://github.com/JavadAg/weave-cv/commit/46923295f48b4a8212834fca72997f7d0098a635))
* skipping empty paragraph nodes, empty space at new page ([4690c0b](https://github.com/JavadAg/weave-cv/commit/4690c0bad6c3e22d21857895f273c2063a300eb9))
* small bugs ([f7b05fe](https://github.com/JavadAg/weave-cv/commit/f7b05fe6dfe6ca96c60233c3907bb31ec38b1e86))
* small issues ([b9066d6](https://github.com/JavadAg/weave-cv/commit/b9066d67c5107dd08eb02d0a0bcf862f4a572b96))
* tailwind lint errors ([af64c04](https://github.com/JavadAg/weave-cv/commit/af64c040f350164929f210b405e1e64e63672123))
* update field labels for clarity and consistency in section forms ([7c2835d](https://github.com/JavadAg/weave-cv/commit/7c2835d516466b143f1d3c190b17b0f761ff834d))
* update TypeScript SDK path and improve component structure ([ba29e4a](https://github.com/JavadAg/weave-cv/commit/ba29e4a2df88fcae38ed42e7202b4aa5d5dab183))


### ✨ Features

* add 'present' prop to resume components for current status indication ([5d13bb4](https://github.com/JavadAg/weave-cv/commit/5d13bb41ec728a7f45b0bd23e79bd560b236fdb7))
* add autosave, offline support ([de3afae](https://github.com/JavadAg/weave-cv/commit/de3afae4493954f1116c14e375d93980cd2c90c6))
* add CONTRIBUTING.md, LICENSE, and update README with setup instructions and features ([be15b22](https://github.com/JavadAg/weave-cv/commit/be15b22341348a9d7b567052e100d5e19e357662))
* add GitHub link button to user dropdown for easy access ([d970409](https://github.com/JavadAg/weave-cv/commit/d970409d39089dbabbcc137e54eddd6defeddff1))
* add heading icon support and migration for new schema version ([801a8fc](https://github.com/JavadAg/weave-cv/commit/801a8fc8c66bc54fd692cb0e2b6c0dd4f79eaaae))
* add landing page ([5baafbd](https://github.com/JavadAg/weave-cv/commit/5baafbdbc7cd59e0be56ce955f34df631217615b))
* add loading skeleton components for resume preview and sections forms ([21af74d](https://github.com/JavadAg/weave-cv/commit/21af74dcc1ba553e86ecd7873f63133bff03120f))
* add MiniResumePreview component for enhanced resume display in ResumeCardContent ([bf0d845](https://github.com/JavadAg/weave-cv/commit/bf0d84584aa4a4d002be2cc222e15358d78fd560))
* add optional width prop to TitleSubtitle ([aad575c](https://github.com/JavadAg/weave-cv/commit/aad575c316bb44ff46ecccb6d61f8426d37ac457))
* add photo checks ([69072e5](https://github.com/JavadAg/weave-cv/commit/69072e5ff0eafbada891fc064db7b7e9b0db6f6e))
* add prettier plugin,changed to google fonts ([31f12af](https://github.com/JavadAg/weave-cv/commit/31f12af417ec62c4ec869690267ec53d4b54afdd))
* add remaining translations ([86b0a30](https://github.com/JavadAg/weave-cv/commit/86b0a305c301e09e953b8425b7708bfe1ae0713f))
* add resetStyles function to Toolbar for clearing text formatting ([168f8a2](https://github.com/JavadAg/weave-cv/commit/168f8a2dd6107ba9f5fd6f0f0029f095eb15a0ff))
* add responsive for resume page ([1d420f6](https://github.com/JavadAg/weave-cv/commit/1d420f61df6ca26bfd2c4b0090c38cdcdc233463))
* add RTL layout support for resume preview ([7513c61](https://github.com/JavadAg/weave-cv/commit/7513c61466a6165c15c770e4e71490d731ce18cb))
* add showDateDay option to date components and update date formatting logic ([23005f3](https://github.com/JavadAg/weave-cv/commit/23005f3ffd53cba6f7982b92214ba6815ee50b5a))
* add Tailwind CSS CLI support and integrate custom CSS for PDF generation ([ac17fa0](https://github.com/JavadAg/weave-cv/commit/ac17fa0d833bdb44b3d1666ada04a840ff7b0a82))
* add template screenshots and enhance template selection modal with image display ([9bf2b79](https://github.com/JavadAg/weave-cv/commit/9bf2b79d750cdd6ef08a947e100a6deba1db2fc9))
* add template switch ([87f16be](https://github.com/JavadAg/weave-cv/commit/87f16beaaa5c2802fe664175b4a1a3c808beeaf5))
* add translation for en,fa ([61a4463](https://github.com/JavadAg/weave-cv/commit/61a4463abb1d6ef91d47384d5d4b087de720a72b))
* add underline and color options for personal details ([8545772](https://github.com/JavadAg/weave-cv/commit/85457728bf9d16c92ad48279649d11135cb8d10a))
* add UserDropdown ([1c60e89](https://github.com/JavadAg/weave-cv/commit/1c60e894451c38e3c47115b23f659a3f077871a6))
* enable showDateDay option for experience, education, course, award, and project data ([99cd193](https://github.com/JavadAg/weave-cv/commit/99cd193795a64325466883cf01ae31ceb24740cf))
* enhance delete and visibility components with tooltip support ([4158a84](https://github.com/JavadAg/weave-cv/commit/4158a8418f53f04e9e625183e5399d134dda87d3))
* enhance loadTailwindCss function to support multiple loading strategies ([2376a03](https://github.com/JavadAg/weave-cv/commit/2376a03932862f9ef72db67ab497a87e666fc3c3))
* enhance personal details section with icon support and new StyledIcon component ([ef744ef](https://github.com/JavadAg/weave-cv/commit/ef744ef414a1a5d2cda957a77fa435b1214891a8))
* enhance section title display with fallback capitalization ([72582a4](https://github.com/JavadAg/weave-cv/commit/72582a40f8deb885bffce644e84b27867b23bd59))
* enhance SEO and meta tags ([adb8587](https://github.com/JavadAg/weave-cv/commit/adb858705ef25aee7a6c386be754abeb3acc459a))
* implement add section ([3671654](https://github.com/JavadAg/weave-cv/commit/36716540e2b459b1a5d4344be16a3d1699bf7b51))
* implement draggable functionality for section contents and update content on reorder ([68d3eb4](https://github.com/JavadAg/weave-cv/commit/68d3eb41eb7bf34943ca7b7254e571da823be7c5))
* implement resume limit checks and disable actions accordingly ([df002f0](https://github.com/JavadAg/weave-cv/commit/df002f0affb3daf098c9a92f9c9f7b0f43fe15b2))
* implement template selection with dynamic loading and improved styling ([19d52f3](https://github.com/JavadAg/weave-cv/commit/19d52f3cc02862869e2f3a50d9026b41190ca127))
* integrate @vueuse/motion for enhanced animations and transitions across landing page components ([7423f8c](https://github.com/JavadAg/weave-cv/commit/7423f8c1abe072f7a3cb08c8cdc76455c0bfa524))
* **resume:** add photo ([8da76d4](https://github.com/JavadAg/weave-cv/commit/8da76d47f1f8010cce07fe930088f1070281936b))
* scaffold v2.0 with i18n, theming, PWA assets, and AI deps ([ea69cae](https://github.com/JavadAg/weave-cv/commit/ea69cae6329ad010f15aadebf17716a6f6e039b0))
