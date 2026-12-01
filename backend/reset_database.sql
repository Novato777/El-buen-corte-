-- ⚠️ BORRA TODOS LOS DATOS DE EL BUEN CORTE. No se puede deshacer.
-- 1. Ejecuta este script en el SQL Editor de Neon.
-- 2. Reinicia el servicio en Render: las tablas se vuelven a crear solas.
DROP TABLE IF EXISTS
  pedido_items, pedidos, inventario, transacciones, mermas,
  simulaciones, notificaciones, business_profile, usuarios
CASCADE;
