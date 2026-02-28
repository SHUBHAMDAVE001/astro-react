import { createContext, useContext, useReducer, useCallback } from "react";
import { generateAnswer } from "../services/logic";

const INITIAL_FREE_QUESTIONS = 3;

const initialState = {
    user: null,
    birthData: null,
    freeRemaining: INITIAL_FREE_QUESTIONS,
    paidCount: 0,
    currentQuestion: null,
    lastAnswer: null,
    history: [],
    notifications: [],
};

function appReducer(state, action) {
    switch (action.type) {
        case "SET_USER":
            return { ...state, user: action.payload };
        case "SET_BIRTH_DATA":
            return { ...state, birthData: action.payload };
        case "SUBMIT_FREE_QUESTION": {
            const answer = generateAnswer(action.payload);
            return {
                ...state,
                currentQuestion: action.payload,
                lastAnswer: answer,
                freeRemaining: state.freeRemaining - 1,
                history: [
                    ...state.history,
                    {
                        question: action.payload,
                        answer,
                        type: "free",
                        time: Date.now(),
                    },
                ],
            };
        }
        case "SUBMIT_PAID_QUESTION": {
            const answer = generateAnswer(state.currentQuestion);
            return {
                ...state,
                lastAnswer: answer,
                paidCount: state.paidCount + 1,
                history: [
                    ...state.history,
                    {
                        question: state.currentQuestion,
                        answer,
                        type: "paid",
                        time: Date.now(),
                    },
                ],
            };
        }
        case "SET_CURRENT_QUESTION":
            return { ...state, currentQuestion: action.payload };
        case "ADD_NOTIFICATION":
            return {
                ...state,
                notifications: [
                    ...state.notifications,
                    { text: action.payload, time: Date.now() },
                ],
            };
        case "RESET":
            return { ...initialState };
        default:
            return state;
    }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(appReducer, initialState);

    const setUser = useCallback(
        (user) => dispatch({ type: "SET_USER", payload: user }),
        []
    );
    const setBirthData = useCallback(
        (data) => dispatch({ type: "SET_BIRTH_DATA", payload: data }),
        []
    );
    const submitFreeQuestion = useCallback(
        (q) => dispatch({ type: "SUBMIT_FREE_QUESTION", payload: q }),
        []
    );
    const submitPaidQuestion = useCallback(
        () => dispatch({ type: "SUBMIT_PAID_QUESTION" }),
        []
    );
    const setCurrentQuestion = useCallback(
        (q) => dispatch({ type: "SET_CURRENT_QUESTION", payload: q }),
        []
    );
    const addNotification = useCallback(
        (text) => dispatch({ type: "ADD_NOTIFICATION", payload: text }),
        []
    );
    const resetState = useCallback(() => dispatch({ type: "RESET" }), []);

    const value = {
        state,
        setUser,
        setBirthData,
        submitFreeQuestion,
        submitPaidQuestion,
        setCurrentQuestion,
        addNotification,
        resetState,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useApp must be used within an AppProvider");
    }
    return context;
}
