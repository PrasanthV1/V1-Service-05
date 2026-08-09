import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { categoriesRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useTopLevelCategoriesQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.categoriesTopLevel,
    queryFn: () => categoriesRepository.getTopLevelCategories(),
    enabled: isFirebaseConfigured,
  })
}
