CREATE DATABASE db_petshop;

USE db_petshop;

CREATE TABLE
	tb_usuarios (
		id_usuario INT PRIMARY KEY AUTO_INCREMENT,
		nome VARCHAR(100) NOT NULL,
		email VARCHAR(100),
		senha VARCHAR(100),
		perfil VARCHAR(50)
	);

CREATE TABLE
	tb_pets (
		id_pet INT PRIMARY KEY AUTO_INCREMENT,
		nome_pet VARCHAR(100),
		especie VARCHAR(50),
		CPF_tutor VARCHAR(50),
		nome_tutor VARCHAR(100),
		telefone_tutor VARCHAR(20)
	);

CREATE TABLE
	tb_consultas (
		id_consulta INT PRIMARY KEY AUTO_INCREMENT,
		id_pet INT NOT NULL,
		data_consulta DATE,
		hora_consulta TIME,
		status VARCHAR(50) DEFAULT 'Agendada',
		FOREIGN KEY (id_pet) REFERENCES tb_pets (id_pet)
	);

INSERT INTO
	tb_usuarios (nome, email, senha, perfil)
VALUES
	(
		'Administrador',
		'admin@gmail.com',
		'123',
		'adm'
	);

INSERT INTO
	tb_pets (
		nome_pet,
		especie,
		CPF_tutor,
		nome_tutor,
		telefone_tutor
	)
VALUES
	(
		'Adelaide',
		'Cachorro',
		'25527700032',
		'Priscyla',
		'(27) 99999-7070'
	),
	(
		'Sifu',
		'Gato',
		'13327732135',
		'Afonso Cláudio da Silva Moura Pinto',
		'(27) 70707-0770'
	);

INSERT INTO
	tb_consultas (
		id_pet,
		data_consulta,
		hora_consulta,
		motivo,
		status
	)
VALUES
	(1, '2026-12-12', '13:30:30', 'Agendada');