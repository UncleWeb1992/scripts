module.exports = (moduleName) => `
import { createSlice } from '@reduxjs/toolkit'
import { IStoreSchema } from '../types'

const initialState:IStoreSchema = {}

const ${moduleName}Slice = createSlice({
    name: '${moduleName}',
    initialState,
    reducers: {}
})

export const ${moduleName}Actions = ${moduleName}Slice.actions
export const ${moduleName}Reducer = ${moduleName}Slice.reducer
    `