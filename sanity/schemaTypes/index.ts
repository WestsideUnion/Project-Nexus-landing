import { type SchemaTypeDefinition } from "sanity"
import { articleType } from "./article"
import { authorType } from "./author"
import { categoryType } from "./category"
import { researchReferenceType } from "./researchReference"
import { portableTextType } from "./objects/portableText"

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    articleType,
    authorType,
    categoryType,
    researchReferenceType,
    portableTextType,
  ],
}
