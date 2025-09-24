"use client";
import styled from "styled-components";

export const Container = styled.div`
    margin-top: 4rem;

    div {
        flex: 1;
        background: var(--shape);
        padding: 1.5rem 2rem;
        border-radius: 0.25rem;
        color: var(--text-title);
    }

    table {
        width: 100%;
        border-spacing: 0 0.5rem;
        
        th {
        color: var(--text-body);
        font-weight: 400;
        padding: 1rem 2rem;
        text-align: left;
        font-size: 0.875rem;
        line-height: 1.6;
        }

        td {
            padding: 1rem 2rem;
            border: 0;
            background: var(--shape);
            color: var(--text-body);
            font-size: 0.875rem;
            line-height: 1.6;
    }
`;
