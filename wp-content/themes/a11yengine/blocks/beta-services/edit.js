import { useState } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import { Button, TextControl, TextareaControl } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

/* eslint-disable jsx-a11y/no-redundant-roles -- Safari can drop list semantics when lists use grid or flex. */

export default function Edit( { attributes, setAttributes } ) {
	const { headline, description, benefits, buttonText, buttonUrl } =
		attributes;
	const [ isEditing, setIsEditing ] = useState( true );

	return (
		<div
			{ ...useBlockProps( { className: 'alignfull a11y-beta-editor' } ) }
		>
			<EditPreviewToolbar
				isEditing={ isEditing }
				onToggle={ () => setIsEditing( ! isEditing ) }
			/>
			{ isEditing ? (
				<>
					<TextControl
						label={ __( 'Heading', 'a11yengine' ) }
						value={ headline }
						onChange={ ( value ) =>
							setAttributes( { headline: value } )
						}
					/>
					<TextareaControl
						label={ __( 'Description', 'a11yengine' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
					{ benefits.map( ( benefit, index ) => (
						<div
							className="a11y-beta-editor__item"
							key={ `benefit-${ index }` }
						>
							<TextControl
								label={ sprintf(
									/* translators: %d is the benefit number. */
									__( 'Service benefit %d', 'a11yengine' ),
									index + 1
								) }
								value={ benefit }
								onChange={ ( value ) => {
									const nextBenefits = [ ...benefits ];
									nextBenefits[ index ] = value;
									setAttributes( { benefits: nextBenefits } );
								} }
							/>
							<Button
								variant="secondary"
								isDestructive
								onClick={ () =>
									setAttributes( {
										benefits: benefits.filter(
											( _, itemIndex ) =>
												itemIndex !== index
										),
									} )
								}
							>
								{ sprintf(
									/* translators: %d is the benefit number. */
									__( 'Remove benefit %d', 'a11yengine' ),
									index + 1
								) }
							</Button>
						</div>
					) ) }
					<Button
						variant="primary"
						onClick={ () =>
							setAttributes( { benefits: [ ...benefits, '' ] } )
						}
					>
						{ __( 'Add benefit', 'a11yengine' ) }
					</Button>
					<TextControl
						label={ __( 'Button text', 'a11yengine' ) }
						value={ buttonText }
						onChange={ ( value ) =>
							setAttributes( { buttonText: value } )
						}
					/>
					<TextControl
						label={ __( 'Button URL', 'a11yengine' ) }
						value={ buttonUrl }
						onChange={ ( value ) =>
							setAttributes( { buttonUrl: value } )
						}
					/>
				</>
			) : (
				<section className="a11y-beta-services a11y-beta-accent">
					<h2>{ headline }</h2>
					<p className="a11y-beta-services__description">
						{ description }
					</p>
					<ul className="a11y-beta-services__benefits" role="list">
						{ benefits.map( ( benefit, index ) => (
							<li key={ `benefit-${ index }` }>{ benefit }</li>
						) ) }
					</ul>
					<span className="a11y-beta-button">{ buttonText }</span>
				</section>
			) }
		</div>
	);
}
