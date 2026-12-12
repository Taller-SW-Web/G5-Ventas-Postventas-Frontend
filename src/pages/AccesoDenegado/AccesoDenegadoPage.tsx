// Se muestra cuando el token no existe o no tiene el rol ADMIN_VENTAS (guía frontend 4).
import { Link } from 'react-router-dom';
import { Button, Center, Stack, Text, Title } from '@mantine/core';

export function AccesoDenegadoPage() {
  const urlLogin = import.meta.env.VITE_SEGURIDAD_LOGIN_URL;

  return (
    <Center component="main" mih="100vh" p="md">
      <Stack align="center" gap="sm" maw={420} ta="center">
        <Title order={1}>Acceso denegado</Title>
        <Text c="dimmed">
          Necesitas iniciar sesión con una cuenta de Gestor de ventas para ver esta sección.
        </Text>
        <Button component={Link} to="/ingresar">
          Ir a iniciar sesión
        </Button>
        {urlLogin && (
          <Button component="a" href={urlLogin} variant="default">
            Iniciar sesión en Seguridad
          </Button>
        )}
      </Stack>
    </Center>
  );
}
