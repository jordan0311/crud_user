import { DataTypes } from 'sequelize';

import db from '../db/connect.js';

export const User = db.define('users', {
	firstname: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	lastname: {
		type: DataTypes.STRING,
		allowNull: false,
	},
	email: {
		type: DataTypes.STRING,
		allowNull: false,
		unique: true,
	},
	password: {
		type: DataTypes.STRING,
	},
	birthday: {
		type: DataTypes.DATEONLY,
		allowNull: false,
	},
});
