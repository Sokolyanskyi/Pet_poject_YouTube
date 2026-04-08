import React from "react";
import styles from './BaseLayout.module.css'
import {Header} from "@/widgets/BaseLayout/ui/Header/Header";
import {LeftMenu} from "@/widgets/BaseLayout/ui/LeftMenu/LeftMenu";

type BaseLayoutProps = Readonly<{
children: React.ReactNode
}>


export const BaseLayout = ({children}: BaseLayoutProps) => {
    return (
        <div className={styles.container}>
            <Header/>
            <LeftMenu/>
            {children}
        </div>
    )
}