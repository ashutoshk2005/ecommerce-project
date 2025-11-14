//worker saga
//watch - takeEvery
import { put, takeEvery } from "redux-saga/effects";
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services";
import { CREATE_MAINCATEGORY, CREATE_MAINCATEGORY_RED, DELETE_MAINCATEGORY, DELETE_MAINCATEGORY_RED, GET_MAINCATEGORY, GET_MAINCATEGORY_RED, UPDATE_MAINCATEGORY, UPDATE_MAINCATEGORY_RED } from "../Constants";

function* createSaga(action) {  // worker sagas
    let response = yield createRecord("maincategory", action.payload)
    yield put({ type: CREATE_MAINCATEGORY_RED, payload: response })
}

function* getSaga(action) {  // worker sagas
    let response = yield getRecord("maincategory")
    yield put({ type: GET_MAINCATEGORY_RED, payload: response })
}

function* updateSaga(action) {  // worker sagas
    let response = yield updateRecord("maincategory", action.payload)
    yield put({ type: UPDATE_MAINCATEGORY_RED, payload: response })
}
function* deleteSaga(action) {  // worker sagas
    let response = yield deleteRecord("maincategory", action.payload)
    yield put({ type: DELETE_MAINCATEGORY_RED, payload: response })
}

export default function* MainCategorySagas() {
    yield takeEvery(CREATE_MAINCATEGORY, createSaga) //WORKER 
    yield takeEvery(GET_MAINCATEGORY, getSaga) //WORKER 
    yield takeEvery(UPDATE_MAINCATEGORY, updateSaga) //WORKER 
    yield takeEvery(DELETE_MAINCATEGORY, deleteSaga) //WORKER 
}