import type { Schema, Struct } from '@strapi/strapi';

export interface ProductProductVariant extends Struct.ComponentSchema {
  collectionName: 'components_product_product_variants';
  info: {
    displayName: 'ProductVariant';
    icon: 'stack';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    price: Schema.Attribute.Integer;
    size: Schema.Attribute.String & Schema.Attribute.Required;
    sku: Schema.Attribute.String & Schema.Attribute.Required;
    stock: Schema.Attribute.Integer;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'product.product-variant': ProductProductVariant;
    }
  }
}
