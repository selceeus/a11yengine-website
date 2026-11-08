import { useState } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import { TextControl, TextareaControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

export default function Edit( { attributes, setAttributes } ) {
	const { headline, description, gravityFormId } = attributes;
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
					<TextControl
						label={ __( 'Gravity Forms ID', 'a11yengine' ) }
						help={ __(
							'Set the ID of the form containing your Name, Email, and Company fields.',
							'a11yengine'
						) }
						type="number"
						min="0"
						value={ gravityFormId ? String( gravityFormId ) : '' }
						onChange={ ( value ) =>
							setAttributes( {
								gravityFormId: Math.max(
									0,
									Number.parseInt( value, 10 ) || 0
								),
							} )
						}
					/>
				</>
			) : (
				<section className="a11y-beta-signup" id="secure-your-spot">
					<div className="a11y-beta-signup__inner">
						<div>
							<h2>{ headline }</h2>
							<p>{ description }</p>
						</div>
						<div className="a11y-beta-signup__form-preview">
							{ [ 'Name', 'Email', 'Company' ].map( ( label ) => (
								<div
									className="a11y-beta-signup__field-preview"
									key={ label }
								>
									<span>{ label }</span>
									<span aria-hidden="true" />
								</div>
							) ) }
							<span className="a11y-beta-button">
								{ __( 'Sign Up!', 'a11yengine' ) }
							</span>
							{ ! gravityFormId && (
								<p className="a11y-beta-signup__notice">
									{ __(
										'Set a Gravity Forms ID in the block settings to enable submissions.',
										'a11yengine'
									) }
								</p>
							) }
						</div>
					</div>
				</section>
			) }
		</div>
	);
}
