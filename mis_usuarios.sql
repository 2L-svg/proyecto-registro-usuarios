
SELECT * FROM public.mis_usuarios
alter table mis_usuarios
rename column pasworrd to password

select * from mis_usuarios 

INSERT INTO mis_usuarios(nombre,password)
VALUES ('prueba','1234');

delete from mis_usuarios
where nombre = 'edgar';

TRUNCATE TABLE mis_usuarios;