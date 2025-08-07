import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group'
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import { OptionType, fontSizeOptions, defaultArticleState,
	ArticleStateType, fontFamilyOptions, fontColors, backgroundColors, contentWidthArr} from 'src/constants/articleProps'

import styles from './ArticleParamsForm.module.scss';
import { useState, FormEvent, useRef, useEffect } from 'react';

type TArcticleParamsForm = {
	initialState: ArticleStateType,
	setState: (state:ArticleStateType) => void
}

export const ArticleParamsForm = ({initialState, setState}: TArcticleParamsForm) => {
	const [isOpen, setIsOpen] = useState(false);
	const [sideBarState, setSideBarState] = useState<ArticleStateType>(initialState);
	const sidebarRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};
	
		if (isOpen) {
		    document.addEventListener('mousedown', handleClickOutside);
		} else {
			document.removeEventListener('mousedown', handleClickOutside);
		}
	}, [isOpen]);

	const changeFontFamily = (select: OptionType) => {
		setSideBarState({...sideBarState, fontFamilyOption: select})
	}

	const changeFontSize = (select: OptionType) => {
		setSideBarState({...sideBarState, fontSizeOption: select})
	}

	const changeFontColor = (select: OptionType) => {
		setSideBarState({...sideBarState, fontColor: select})
	}

	const changeContainerWidth = (select: OptionType) => {
		setSideBarState({...sideBarState, contentWidth: select})
	}

	const changeBgColor = (select: OptionType) => {
		setSideBarState({...sideBarState, backgroundColor: select})
	}
	
	const togglePanel = () => {
		setIsOpen(!isOpen);
	};


	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		setState(sideBarState)
	};

	const handleReset = (e: FormEvent) => {
		e.preventDefault();
		setSideBarState(defaultArticleState)
		setState(defaultArticleState)
	}

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={togglePanel}/>
			<aside ref={sidebarRef} className={`${styles.container} ${isOpen ? styles.container_open : ''}`} >
				<form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
					<Text 
                        size = {31} 
                        weight = {800} 
                        uppercase 
                        as = {'h2'}
                        align = 'left'
                    >
                        Задайте параметры
                    </Text>
					<Select 
                        selected = {sideBarState.fontFamilyOption}
                        options = {fontFamilyOptions}
                        onChange = {changeFontFamily}
                        title = 'Шрифт'/>
					<RadioGroup 
                        name = 'fontSize' 
                        options = {fontSizeOptions} 
                        selected = {sideBarState.fontSizeOption}
                        onChange = {changeFontSize}
                        title = 'Размер шрифта'
                    />
					<Select 
                        selected = {sideBarState.fontColor}
                        options = {fontColors}
                        onChange = {changeFontColor}
                        title = 'Цвет шрифта'
                    />
                    <Separator/>
                    <Select 
                        selected = {sideBarState.backgroundColor}
                        options = {backgroundColors}
                        onChange = {changeBgColor}
                        title = 'Цвет фона'						
                    />
                    <Select 
                        selected = {sideBarState.contentWidth}
                        options = {contentWidthArr}
                        onChange = {changeContainerWidth}
                        title = 'Ширина контента'						
                    />
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
