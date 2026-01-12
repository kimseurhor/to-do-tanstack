# Quick Reference: Clean Architecture + Feature Slices

## File Organization Reference

### Where does each type of code live?

```
✅ Business logic (validation, rules)        → src/domain/entities/
✅ Data contracts/interfaces                 → src/domain/repositories/
✅ Use case orchestration                    → src/application/services/
✅ Data transformation objects               → src/application/dtos/
✅ Database/ORM implementation               → src/infrastructure/database/
✅ Service instantiation                     → src/infrastructure/container.ts
✅ External request handling                 → src/interface-adapters/controllers/
✅ React components                          → src/features/{feature}/ui/
✅ Page components                           → src/features/{feature}/pages/
✅ Server functions (mutations)              → src/features/{feature}/server/actions.ts
✅ Server functions (queries)                → src/features/{feature}/server/loaders.ts
✅ Feature utilities                         → src/features/{feature}/lib/
```

## Adding a New Feature

### Step 1: Domain Layer
```typescript
// src/domain/entities/MyFeature.ts
export class MyFeatureEntity {
  // Business logic here
}

// src/domain/repositories/IMyFeatureRepository.ts
export interface IMyFeatureRepository {
  create(...): Promise<MyFeatureEntity>
  // contract methods
}
```

### Step 2: Application Layer
```typescript
// src/application/dtos/MyFeatureDTO.ts
export interface CreateMyFeatureDTO { ... }

// src/application/services/MyFeatureService.ts
export class MyFeatureService {
  constructor(private repo: IMyFeatureRepository) {}
  async create(input: CreateMyFeatureDTO) { ... }
}
```

### Step 3: Infrastructure Layer
```typescript
// src/infrastructure/database/MyFeatureRepository.ts
export class DrizzleMyFeatureRepository implements IMyFeatureRepository {
  async create(...): Promise<MyFeatureEntity> {
    // Database implementation
  }
}

// Update src/infrastructure/container.ts
export function getMyFeatureService() { ... }
```

### Step 4: Feature Layer
```typescript
// src/features/myfeature/ui/MyFeatureForm.tsx
export function MyFeatureForm() { ... }

// src/features/myfeature/server/actions.ts
import { getMyFeatureService } from '@/infrastructure/container'
export const createMyFeature = createServerFn(...)

// src/features/myfeature/pages/MyFeaturePage.tsx
export function MyFeaturePage() { ... }

// src/routes/myfeature/new/index.tsx (minimal)
export const Route = createFileRoute('/myfeature/new')({
  component: MyFeaturePage
})
```

## Common Questions

**Q: Where should I put business logic?**
A: Domain layer (entities). Never in UI or database layer.

**Q: Where should I validate user input?**
A: Application service (before calling domain/repository).

**Q: Can features import from other features?**
A: Use domain/application layers for shared logic. Features stay isolated.

**Q: How do I test this?**
A: Test each layer independently. Domain needs no mocks. Service mocks only repository interface.

**Q: When should I create a new service?**
A: For each domain concept that needs orchestration (Todo, User, Project, etc.)

## Import Cheatsheet

```typescript
// In Feature components
import { getTodoService } from '@/infrastructure/container'
import { TodoEntity } from '@/domain/entities/Todo'
import { createServerFn } from '@tanstack/react-start'

// In Application Service
import { ITodoRepository } from '@/domain/repositories/ITodoRepository'
import { TodoEntity } from '@/domain/entities/Todo'
import { TodoDTO } from '../dtos/TodoDTO'

// In Infrastructure
import { ITodoRepository } from '@/domain/repositories/ITodoRepository'
import { TodoEntity } from '@/domain/entities/Todo'
import { db } from '@/db'

// In Domain (minimal imports!)
// Should only import other domain files
import { TodoEntity } from './Todo'
```

## Dependency Rules (Critical!)

```
✅ Domain   → (nothing, independent)
✅ Domain   ← Application, Infrastructure
✅ App      → Domain
✅ Infra    → Domain, App
✅ Features → Application, Infrastructure, Domain
❌ Domain   ← Features, UI (NEVER!)
❌ Domain   ← External libraries/framework (NEVER!)
```

---

Your architecture is now **scalable**, **testable**, and **maintainable**! 🎯
